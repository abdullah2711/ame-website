import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

export function openDatabase(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(path.join(dataDir, 'media'), { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'ame.sqlite'));
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      scope TEXT NOT NULL DEFAULT '',
      service_ids TEXT NOT NULL DEFAULT '[]',
      sector TEXT NOT NULL DEFAULT '',
      location_label TEXT NOT NULL DEFAULT '',
      completion_date TEXT NOT NULL DEFAULT '',
      execution_status TEXT NOT NULL DEFAULT '',
      equipment TEXT NOT NULL DEFAULT '[]',
      outcome TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      published_at TEXT
    );
    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      file_name TEXT NOT NULL,
      alt TEXT NOT NULL DEFAULT '',
      caption TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS slug_history (
      old_slug TEXT PRIMARY KEY,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      id_hash TEXT PRIMARY KEY,
      csrf TEXT NOT NULL,
      username TEXT,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  // Safe migration for databases created before execution_status was added.
  const cols = db.prepare('PRAGMA table_info(projects)').all().map((c) => c.name);
  if (!cols.includes('execution_status')) {
    db.exec("ALTER TABLE projects ADD COLUMN execution_status TEXT NOT NULL DEFAULT ''");
  }
  return db;
}

export function nowIso() {
  return new Date().toISOString();
}

export function rowToProject(row, media = []) {
  if (!row) return null;
  let serviceIds = [];
  let equipment = [];
  try {
    serviceIds = JSON.parse(row.service_ids || '[]');
  } catch {}
  try {
    equipment = JSON.parse(row.equipment || '[]');
  } catch {}
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    scope: row.scope,
    serviceIds: Array.isArray(serviceIds) ? serviceIds : [],
    sector: row.sector,
    locationLabel: row.location_label,
    completionDate: row.completion_date,
    executionStatus: row.execution_status || '',
    equipment: Array.isArray(equipment) ? equipment : [],
    outcome: row.outcome,
    status: row.status,
    featured: Boolean(row.featured),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
    media: media.map((m) => ({
      id: m.id,
      fileName: m.file_name,
      alt: m.alt,
      caption: m.caption,
      sortOrder: m.sort_order,
    })),
  };
}

export class Store {
  constructor(dataDir) {
    this.dataDir = dataDir;
    this.db = openDatabase(dataDir);
    this.mediaDir = path.join(dataDir, 'media');
  }

  close() {
    this.db.close();
  }

  // ---- meta ----
  getMeta(key, fallback = null) {
    const row = this.db.prepare('SELECT value FROM meta WHERE key = ?').get(key);
    return row ? row.value : fallback;
  }

  setMeta(key, value) {
    this.db
      .prepare('INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
      .run(key, String(value));
  }

  // ---- projects ----
  mediaFor(projectId) {
    return this.db
      .prepare('SELECT * FROM media WHERE project_id = ? ORDER BY sort_order ASC, id ASC')
      .all(projectId);
  }

  allProjects() {
    const rows = this.db.prepare('SELECT * FROM projects ORDER BY updated_at DESC, id DESC').all();
    return rows.map((r) => rowToProject(r, this.mediaFor(r.id)));
  }

  publishedProjects(featuredOnly = false) {
    const sql = featuredOnly
      ? "SELECT * FROM projects WHERE status = 'published' AND featured = 1 ORDER BY COALESCE(published_at, updated_at) DESC, id DESC"
      : "SELECT * FROM projects WHERE status = 'published' ORDER BY COALESCE(published_at, updated_at) DESC, id DESC";
    return this.db
      .prepare(sql)
      .all()
      .map((r) => rowToProject(r, this.mediaFor(r.id)));
  }

  getProject(id) {
    const row = this.db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    return row ? rowToProject(row, this.mediaFor(row.id)) : null;
  }

  getProjectBySlug(slug, status = null) {
    const row = status
      ? this.db.prepare('SELECT * FROM projects WHERE slug = ? AND status = ?').get(slug, status)
      : this.db.prepare('SELECT * FROM projects WHERE slug = ?').get(slug);
    return row ? rowToProject(row, this.mediaFor(row.id)) : null;
  }

  slugExists(slug, excludeId = null) {
    const row = excludeId
      ? this.db.prepare('SELECT id FROM projects WHERE slug = ? AND id != ?').get(slug, excludeId)
      : this.db.prepare('SELECT id FROM projects WHERE slug = ?').get(slug);
    return Boolean(row);
  }

  oldSlugOwner(slug) {
    return this.db.prepare('SELECT project_id FROM slug_history WHERE old_slug = ?').get(slug) || null;
  }

  createProject(data) {
    const now = nowIso();
    const result = this.db
      .prepare(
        `INSERT INTO projects
         (slug, title, summary, scope, service_ids, sector, location_label, completion_date, execution_status, equipment, outcome, status, featured, created_at, updated_at, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, NULL)`
      )
      .run(
        data.slug,
        data.title || '',
        data.summary || '',
        data.scope || '',
        JSON.stringify(data.serviceIds || []),
        data.sector || '',
        data.locationLabel || '',
        data.completionDate || '',
        data.executionStatus || '',
        JSON.stringify(data.equipment || []),
        data.outcome || '',
        data.featured ? 1 : 0,
        now,
        now
      );
    return Number(result.lastInsertRowid);
  }

  updateProjectFields(id, data) {
    const existing = this.getProject(id);
    if (!existing) throw new Error('Project not found');
    if (data.slug && data.slug !== existing.slug) {
      this.db
        .prepare('INSERT OR REPLACE INTO slug_history (old_slug, project_id, created_at) VALUES (?, ?, ?)')
        .run(existing.slug, id, nowIso());
    }
    const next = { ...existing, ...data };
    this.db
      .prepare(
        `UPDATE projects SET
          slug = ?, title = ?, summary = ?, scope = ?, service_ids = ?, sector = ?, location_label = ?,
          completion_date = ?, execution_status = ?, equipment = ?, outcome = ?, featured = ?, updated_at = ?
         WHERE id = ?`
      )
      .run(
        next.slug,
        next.title || '',
        next.summary || '',
        next.scope || '',
        JSON.stringify(next.serviceIds || []),
        next.sector || '',
        next.locationLabel || '',
        next.completionDate || '',
        next.executionStatus || '',
        JSON.stringify(next.equipment || []),
        next.outcome || '',
        next.featured ? 1 : 0,
        nowIso(),
        id
      );
    return this.getProject(id);
  }

  setProjectStatus(id, status) {
    const now = nowIso();
    if (status === 'published') {
      this.db
        .prepare(
          "UPDATE projects SET status = 'published', published_at = COALESCE(published_at, ?), updated_at = ? WHERE id = ?"
        )
        .run(now, now, id);
    } else {
      this.db.prepare('UPDATE projects SET status = ?, updated_at = ? WHERE id = ?').run(status, now, id);
    }
    return this.getProject(id);
  }

  deleteProject(id) {
    const media = this.mediaFor(id);
    this.db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    for (const m of media) {
      try {
        fs.unlinkSync(path.join(this.mediaDir, m.file_name));
      } catch {}
    }
  }

  // ---- media ----
  addMedia(projectId, fileName, alt = '', caption = '') {
    const max = this.db
      .prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM media WHERE project_id = ?')
      .get(projectId);
    const result = this.db
      .prepare('INSERT INTO media (project_id, file_name, alt, caption, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(projectId, fileName, alt, caption, (max?.m || 0) + 1, nowIso());
    return Number(result.lastInsertRowid);
  }

  updateMedia(id, projectId, { alt, caption, sortOrder }) {
    this.db
      .prepare('UPDATE media SET alt = ?, caption = ?, sort_order = ? WHERE id = ? AND project_id = ?')
      .run(alt || '', caption || '', Number.isFinite(sortOrder) ? sortOrder : 0, id, projectId);
  }

  deleteMedia(id, projectId) {
    const row = this.db.prepare('SELECT * FROM media WHERE id = ? AND project_id = ?').get(id, projectId);
    if (!row) return false;
    this.db.prepare('DELETE FROM media WHERE id = ? AND project_id = ?').run(id, projectId);
    try {
      fs.unlinkSync(path.join(this.mediaDir, row.file_name));
    } catch {}
    return true;
  }

  // ---- sessions ----
  createSession(idHash, csrf, username, expiresAt) {
    this.db
      .prepare('INSERT INTO sessions (id_hash, csrf, username, expires_at, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(idHash, csrf, username, expiresAt, Date.now());
  }

  getSession(idHash) {
    const row = this.db.prepare('SELECT * FROM sessions WHERE id_hash = ?').get(idHash);
    if (!row) return null;
    if (row.expires_at <= Date.now()) {
      this.db.prepare('DELETE FROM sessions WHERE id_hash = ?').run(idHash);
      return null;
    }
    return row;
  }

  deleteSession(idHash) {
    this.db.prepare('DELETE FROM sessions WHERE id_hash = ?').run(idHash);
  }

  purgeExpiredSessions() {
    this.db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(Date.now());
  }
}
