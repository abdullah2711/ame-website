import crypto from 'node:crypto';

const password = process.argv[2] || process.env.NEW_ADMIN_PASSWORD;
if (!password || password.length < 12) {
  console.error('Usage: npm run hash-password -- "<password of at least 12 characters>"');
  console.error('Or set NEW_ADMIN_PASSWORD in the environment. Do not pass passwords to shell logs in shared environments.');
  process.exit(1);
}
const salt = crypto.randomBytes(16);
const N = 16384;
const r = 8;
const p = 1;
const hash = crypto.scryptSync(password, salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
console.log(`scrypt$${N}$${r}$${p}$${salt.toString('hex')}$${hash.toString('hex')}`);
