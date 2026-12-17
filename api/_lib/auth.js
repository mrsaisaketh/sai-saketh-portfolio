import crypto from 'node:crypto';

const COOKIE_NAME = 'sai_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const DEFAULT_ADMIN_USERNAME = 'saisaketh';
const DEFAULT_PASSWORD_SALT = 'a3b0b71c43643bd5e9a4a90371d9fafd';
const DEFAULT_PASSWORD_HASH =
  'ca0fba92d581bd4cc8b677d6ac16394771ac996f893503ad10a25f0604acadf1565794f119a654a6ae33f0a737c859f6ed2bfe8913d642ce04f1a27ae556a9dd';

function sha256Buffer(value) {
  return crypto.createHash('sha256').update(String(value || ''), 'utf8').digest();
}

function safeEqual(a, b) {
  const bufA = sha256Buffer(a);
  const bufB = sha256Buffer(b);
  return crypto.timingSafeEqual(bufA, bufB);
}

function getExpectedUsername() {
  return (process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME).trim();
}

function getSigningSecret() {
  const explicit = (process.env.ADMIN_SESSION_SECRET || '').trim();
  if (explicit) return explicit;
  const seed = `${getExpectedUsername()}:${process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD_HASH}:${process.env.VERCEL_PROJECT_ID || 'sai-saketh-portfolio'}`;
  return crypto.createHash('sha256').update(seed, 'utf8').digest('hex');
}

export function isAuthConfigured() {
  return true;
}

export function verifyCredentials(username, password) {
  const cleanUser = String(username || '').trim();
  const cleanPass = String(password || '').trim();
  if (!cleanUser || !cleanPass) return false;

  if (!safeEqual(cleanUser.toLowerCase(), getExpectedUsername().toLowerCase())) {
    return false;
  }

  const envPassword = (process.env.ADMIN_PASSWORD || '').trim();
  if (envPassword) {
    return safeEqual(cleanPass, envPassword);
  }

  const derived = crypto.scryptSync(cleanPass, DEFAULT_PASSWORD_SALT, 64);
  const expected = Buffer.from(DEFAULT_PASSWORD_HASH, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

export function createSessionToken(username) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      exp: Date.now() + SESSION_TTL_MS,
    }),
    'utf8'
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function parseCookies(cookieHeader = '') {
  const out = {};
  for (const part of String(cookieHeader).split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

export function verifyAdminRequest(req) {
  const cookies = parseCookies(req.headers?.cookie || '');
  const token = cookies[COOKIE_NAME];
  if (!token || !token.includes('.')) return null;

  const [payloadB64, sigB64] = token.split('.');
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payloadB64)
    .digest('base64url');

  if (!safeEqual(sigB64, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!parsed?.sub || !parsed?.exp || parsed.exp < Date.now()) {
      return null;
    }
    if (!safeEqual(String(parsed.sub).toLowerCase(), getExpectedUsername().toLowerCase())) {
      return null;
    }
    return { username: parsed.sub };
  } catch {
    return null;
  }
}

export function buildSessionCookie(token, req) {
  const isProd = Boolean(process.env.VERCEL) || req.headers?.['x-forwarded-proto'] === 'https';
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isProd) parts.push('Secure');
  return parts.join('; ');
}

export function buildClearSessionCookie(req) {
  const isProd = Boolean(process.env.VERCEL) || req.headers?.['x-forwarded-proto'] === 'https';
  const parts = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isProd) parts.push('Secure');
  return parts.join('; ');
}
