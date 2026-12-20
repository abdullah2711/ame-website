import { esc, formatDateTime, icon } from './views.js';
import { services, getService } from './services.js';
import { company } from './company.js';

function adminLayout(title, body, { user = null, csrf = '' } = {}) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(title)} — Admin</title>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/admin.css">
</head>
<body class="admin-body">
<header class="admin-header">
  <div class="admin-header-inner">
    <a class="admin-brand" href="/admin/">Al Mustafa <span>Electric Traders · Project editor</span></a>
    <nav class="admin-nav" aria-label="Admin">
      <a href="/admin/">Projects</a>
      <a href="/" target="_blank" rel="noopener">View site</a>
      <a href="/company-profile/" target="_blank" rel="noopener">Profile</a>
      ${user ? `<span class="admin-user">Signed in as ${esc(user)}</span>
        <form method="post" action="/admin/logout" class="inline-form">
          <input type="hidden" name="_csrf" value="${esc(csrf)}">
          <button class="btn btn-small btn-secondary" type="submit">Sign out</button>
        </form>` : ''}
    </nav>
  </div>
</header>
<main class="admin-main">
${body}
</main>
</body>
</html>`;
}

export function adminLoginPage({ csrf, error = '', notice = '' }) {
  const body = `<div class="admin-login">
    <h1>Sign in</h1>
    <p>Private project editor. Not linked from the public site.</p>
    ${error ? `<div class="alert alert-error" role="alert">${esc(error)}</div>` : ''}
    ${notice ? `<div class="alert alert-info">${esc(notice)}</div>` : ''}
    <form method="post" action="/admin/login" class="admin-form">
      <input type="hidden" name="_csrf" value="${esc(csrf)}">
      <div class="field">
        <label for="username">Username</label>
        <input id="username" name="username" type="text" autocomplete="username" required maxlength="80">
      </div>
      <div class="field">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" autocomplete="current-password" required maxlength="200">
      </div>
      <button class="btn btn-primary" type="submit">Sign in</button>
    </form>
  </div>`;
  return adminLayout('Sign in', body);
}

export function adminDashboardPage({ projects, csrf, notice = '', error = '' }) {
  const rows = projects.length
    ? projects
        .map(
          (p) => `<tr>
            <td><strong>${esc(p.title || '(untitled draft)')}</strong><br><span class="admin-muted">/${esc(p.slug)}</span></td>
            <td><span class="status status-${esc(p.status)}">${esc(p.status)}</span>${p.featured ? ' <span class="status status-featured">featured</span>' : ''}</td>
            <td>${p.media.length} photo${p.media.length === 1 ? '' : 's'}</td>
            <td>${esc(formatDateTime(p.updatedAt))}</td>
            <td class="admin-row-actions">
              <a class="btn btn-small btn-primary" href="/admin/projects/${p.id}/edit">Edit</a>
              <a class="btn btn-small btn-secondary" href="/admin/projects/${p.id}/preview" target="_blank" rel="noopener">Preview</a>
            </td>
          </tr>`
        )
        .join('')
    : `<tr><td colspan="5" class="admin-empty">No projects yet. Published projects appear automatically on the website, company profile and PDF.</td></tr>`;
  const body = `<div class="admin-head">
      <div>
        <h1>Projects</h1>
        <p>Add verified work records, preview drafts, publish and archive. Public pages, the company profile and the PDF update together when you publish.</p>
      </div>
      <a class="btn btn-primary" href="/admin/projects/new">New project</a>
    </div>
    ${notice ? `<div class="alert alert-info" role="status">${esc(notice)}</div>` : ''}
    ${error ? `<div class="alert alert-error" role="alert">${esc(error)}</div>` : ''}
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Project</th><th>Status</th><th>Photos</th><th>Last updated</th><th><span class="visually-hidden">Actions</span></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="admin-muted admin-footnote">Drafts and archived records are never public. Only records with status <strong>published</strong> appear on the projects page, relevant service pages, company profile and PDF. Customer enquiry forms do not exist on this site.</p>
`;
  return adminLayout('Projects', body, { user: 'owner', csrf });
}

function projectFields(p, { csrf, isNew }) {
  const selectedServices = Array.isArray(p.serviceIds)
    ? p.serviceIds
    : p.serviceIds
      ? [p.serviceIds]
      : [];
  const serviceChecks = services
    .map(
      (s) => `<label class="check-field">
        <input type="checkbox" name="serviceIds" value="${esc(s.slug)}" ${selectedServices.includes(s.slug) ? 'checked' : ''}>
        <span>${esc(s.name)}</span>
      </label>`
    )
    .join('');
  const equipmentText = (p.equipment || []).map((r) => `${r.label}: ${r.value}`).join('\n');
  return `
    <div class="field-grid">
      <div class="field field-wide">
        <label for="title">Project title <span class="req">required</span></label>
        <input id="title" name="title" type="text" required maxlength="140" value="${esc(p.title || '')}" placeholder="e.g. Submersible pump replacement for a commercial building">
        <p class="field-hint">Use a factual, approved title. Do not include private client names without permission.</p>
      </div>
      <div class="field">
        <label for="slug">URL slug</label>
        <input id="slug" name="slug" type="text" maxlength="80" value="${esc(p.slug || '')}" pattern="[a-z0-9-]*" placeholder="auto from title if left empty">
        <p class="field-hint">Lowercase letters, numbers and hyphens. Changing a published slug adds a redirect from the old URL.</p>
      </div>
      <div class="field">
        <label for="completionDate">Completion date <span class="field-hint-inline">(optional, approved)</span></label>
        <input id="completionDate" name="completionDate" type="text" maxlength="10" value="${esc(p.completionDate || '')}" placeholder="YYYY, YYYY-MM or YYYY-MM-DD">
        <p class="field-hint">Enter only if the date is verified and approved for publication.</p>
      </div>
      <div class="field">
        <label for="executionStatus">Execution status <span class="field-hint-inline">(optional, verified only)</span></label>
        <select id="executionStatus" name="executionStatus">
          <option value="" ${!p.executionStatus ? 'selected' : ''}>Not stated — omit from public page</option>
          <option value="completed" ${p.executionStatus === 'completed' ? 'selected' : ''}>Completed (verified)</option>
          <option value="ongoing" ${p.executionStatus === 'ongoing' ? 'selected' : ''}>Ongoing (verified)</option>
        </select>
        <p class="field-hint">Shown on the public project and profile only when verified and approved.</p>
      </div>
      <div class="field field-wide">
        <label for="summary">Summary <span class="req">required</span></label>
        <textarea id="summary" name="summary" rows="2" required maxlength="320">${esc(p.summary || '')}</textarea>
        <p class="field-hint">One or two factual sentences shown in listings and metadata.</p>
      </div>
      <div class="field field-wide">
        <label for="scope">Scope and work performed <span class="req">required</span></label>
        <textarea id="scope" name="scope" rows="7" required>${esc(p.scope || '')}</textarea>
        <p class="field-hint">Plain text. Separate paragraphs with a blank line. Describe only verified work actually performed.</p>
      </div>
      <div class="field field-wide">
        <fieldset>
          <legend>Service categories <span class="req">at least one</span></legend>
          <div class="check-grid">${serviceChecks}</div>
        </fieldset>
      </div>
      <div class="field">
        <label for="sector">Client or sector label <span class="field-hint-inline">(optional)</span></label>
        <input id="sector" name="sector" type="text" maxlength="120" value="${esc(p.sector || '')}" placeholder="e.g. Commercial building (only with approval)">
      </div>
      <div class="field">
        <label for="locationLabel">Public location label <span class="field-hint-inline">(optional)</span></label>
        <input id="locationLabel" name="locationLabel" type="text" maxlength="120" value="${esc(p.locationLabel || '')}" placeholder="e.g. Rawalpindi (only if approved)">
      </div>
      <div class="field field-wide">
        <label for="equipment">Equipment and verified details <span class="field-hint-inline">(optional)</span></label>
        <textarea id="equipment" name="equipment" rows="4" placeholder="One row per line, format Label: value&#10;e.g. Pump type: Submersible&#10;Rating: 3 HP">${esc(equipmentText)}</textarea>
      </div>
      <div class="field field-wide">
        <label for="outcome">Outcome or acceptance <span class="field-hint-inline">(optional, only if evidenced)</span></label>
        <textarea id="outcome" name="outcome" rows="3" maxlength="600">${esc(p.outcome || '')}</textarea>
        <p class="field-hint">Only publish a result, test or acceptance statement if it is documented and approved.</p>
      </div>
      <div class="field field-wide">
        <label class="check-field"><input type="checkbox" name="featured" value="1" ${p.featured ? 'checked' : ''}><span>Feature on the homepage project section</span></label>
      </div>
    </div>`;
}

export function adminNewProjectPage({ csrf, error = '', values = {} }) {
  const body = `<div class="admin-head"><div><h1>New project</h1><p>Start with a draft. You can add photographs and publish once the details are verified.</p></div><a class="text-link" href="/admin/">Back to projects</a></div>
    ${error ? `<div class="alert alert-error" role="alert">${esc(error)}</div>` : ''}
    <form method="post" action="/admin/projects" class="admin-form admin-card">
      <input type="hidden" name="_csrf" value="${esc(csrf)}">
      ${projectFields(values, { csrf, isNew: true })}
      <div class="admin-form-actions">
        <button class="btn btn-primary" type="submit">Save draft</button>
        <a class="btn btn-secondary" href="/admin/">Cancel</a>
      </div>
    </form>`;
  return adminLayout('New project', body, { user: 'owner', csrf });
}

export function adminEditProjectPage({ project, csrf, notice = '', error = '', profileRevision }) {
  const isPublished = project.status === 'published';
  const statusNote = isPublished
    ? 'This project is live. Saving changes regenerates the company profile and PDF.'
    : project.status === 'archived'
      ? 'This project is archived and not public. Editing and publishing will restore it.'
      : 'This project is a draft and not public.';
  const mediaItems = project.media.length
    ? project.media
        .map(
          (m) => `<div class="media-item">
          <div class="media-thumb"><img src="/admin/media/${encodeURIComponent(m.fileName)}" alt="${esc(m.alt || 'Uploaded project image')}" width="240" height="160"></div>
          <form method="post" action="/admin/projects/${project.id}/media/${m.id}" class="media-fields">
            <input type="hidden" name="_csrf" value="${esc(csrf)}">
            <div class="field">
              <label for="alt-${m.id}">Alt text <span class="req">required to publish</span></label>
              <input id="alt-${m.id}" name="alt" type="text" maxlength="200" value="${esc(m.alt)}" placeholder="Describe what the photo shows">
            </div>
            <div class="field">
              <label for="caption-${m.id}">Caption</label>
              <input id="caption-${m.id}" name="caption" type="text" maxlength="200" value="${esc(m.caption)}" placeholder="Optional caption">
            </div>
            <div class="field field-order">
              <label for="order-${m.id}">Order</label>
              <input id="order-${m.id}" name="sortOrder" type="number" min="0" max="999" value="${m.sortOrder}">
            </div>
            <div class="media-actions">
              <button class="btn btn-small btn-primary" type="submit" name="action" value="save">Save photo details</button>
              <button class="btn btn-small btn-danger" type="submit" name="action" value="delete">Remove photo</button>
            </div>
          </form>
        </div>`
        )
        .join('')
    : '<p class="admin-muted">No photographs uploaded. A text-only verified record is acceptable when images are not authorized.</p>';

  const body = `<div class="admin-head">
      <div>
        <p class="admin-breadcrumb"><a href="/admin/">Projects</a> / ${esc(project.title || 'Untitled draft')}</p>
        <h1>${esc(project.title || 'Untitled draft')}</h1>
        <p><span class="status status-${esc(project.status)}">${esc(project.status)}</span> · Last updated ${esc(formatDateTime(project.updatedAt))} · Profile revision ${esc(profileRevision)}</p>
      </div>
      <div class="admin-head-actions">
        <a class="btn btn-secondary" href="/admin/projects/${project.id}/preview" target="_blank" rel="noopener">Preview</a>
        ${isPublished ? `<a class="btn btn-primary" href="/projects/${esc(project.slug)}/" target="_blank" rel="noopener">View live</a>` : ''}
      </div>
    </div>
    ${notice ? `<div class="alert alert-info" role="status">${esc(notice)}</div>` : ''}
    ${error ? `<div class="alert alert-error" role="alert">${esc(error)}</div>` : ''}
    <p class="admin-status-note">${esc(statusNote)}</p>

    <section class="admin-card" aria-labelledby="details-heading">
      <h2 id="details-heading">Project details</h2>
      <form method="post" action="/admin/projects/${project.id}" class="admin-form">
        <input type="hidden" name="_csrf" value="${esc(csrf)}">
        ${projectFields(project, { csrf, isNew: false })}
        <div class="admin-form-actions">
          <button class="btn btn-primary" type="submit" name="action" value="save">${isPublished ? 'Save changes (updates site & PDF)' : 'Save draft'}</button>
        </div>
      </form>
    </section>

    <section class="admin-card" aria-labelledby="publishing-heading">
      <h2 id="publishing-heading">Publishing</h2>
      <p>Publishing makes this record public on the projects page, its own page, relevant service pages, the company profile and the PDF. The profile PDF is regenerated before the change is committed; if generation fails, nothing changes.</p>
      <div class="publish-actions">
        ${
          isPublished
            ? `<form method="post" action="/admin/projects/${project.id}/archive" class="inline-form">
                <input type="hidden" name="_csrf" value="${esc(csrf)}">
                <button class="btn btn-secondary" type="submit">Archive (remove from public site & PDF)</button>
              </form>`
            : `<form method="post" action="/admin/projects/${project.id}/publish" class="inline-form">
                <input type="hidden" name="_csrf" value="${esc(csrf)}">
                <button class="btn btn-primary" type="submit">Publish project</button>
              </form>`
        }
      </div>
      ${!isPublished && project.media.some((m) => !m.alt.trim()) ? '<p class="alert alert-warning">Every photograph needs alt text before publishing. Add alt text and save each photo below.</p>' : ''}
    </section>

    <section class="admin-card" aria-labelledby="media-heading">
      <h2 id="media-heading">Photographs</h2>
      <p>JPEG, PNG or WebP only, up to 8 files per upload and 8 MB per file. Images are validated, stripped of metadata (including GPS), resized to a maximum of 1800 px and stored as WebP outside the repository. Only photographs on published projects are publicly served.</p>
      <form method="post" action="/admin/projects/${project.id}/media" enctype="multipart/form-data" class="admin-upload-form">
        <input type="hidden" name="_csrf" value="${esc(csrf)}">
        <div class="field">
          <label for="photos">Add photographs</label>
          <input id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple>
        </div>
        <button class="btn btn-secondary" type="submit">Upload photographs</button>
      </form>
      <div class="media-list">${mediaItems}</div>
    </section>

    <section class="admin-card admin-danger" aria-labelledby="danger-heading">
      <h2 id="danger-heading">Danger zone</h2>
      <p>Removing a project should normally be done by archiving it. Permanent deletion is only available for drafts and archived records and cannot be undone.</p>
      ${
        isPublished
          ? '<p class="admin-muted">Archive this project before permanently deleting it.</p>'
          : `<form method="post" action="/admin/projects/${project.id}/delete" class="admin-form admin-delete-form">
              <input type="hidden" name="_csrf" value="${esc(csrf)}">
              <div class="field">
                <label for="confirm_delete">Type DELETE to permanently remove this record and its photographs</label>
                <input id="confirm_delete" name="confirm_delete" type="text" autocomplete="off" maxlength="20">
              </div>
              <button class="btn btn-danger" type="submit">Permanently delete</button>
            </form>`
      }
    </section>`;
  return adminLayout(`Edit project — ${project.title || 'Draft'}`, body, { user: 'owner', csrf });
}

export function adminForbiddenPage() {
  return adminLayout('Forbidden', `<div class="admin-login"><h1>Not available</h1><p>This action is not available.</p></div>`);
}

export { adminLayout, icon, company };
