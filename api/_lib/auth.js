import crypto from 'node:crypto';

const COOKIE_NAME = 'sai_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function sha256Buffer(value) {
  return crypto.createHash('sha256').update(String(value || ''), 'utf8').digest();
}

function safeEqual(a, b) {
  const bufA = sha256Buffer(a);
  const bufB = sha256Buffer(b);
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSigningSecret() {
  const explicit = (process.env.ADMIN_SESSION_SECRET || '').trim();
  if (explicit) return explicit;
  const fallbackSeed = `${process.env.ADMIN_USERNAME || ''}:${process.env.ADMIN_PASSWORD || ''}:portfolio-admin-v1`;
  return crypto.createHash('sha256').update(fallbackSeed, 'utf8').digest('hex');
}

export function isAuthConfigured() {
  return Boolean(
    (process.env.ADMIN_USERNAME || '').trim() &&
    (process.env.ADMIN_PASSWORD || '').trim()
  );
}

export function verifyCredentials(username, password) {
  if (!isAuthConfigured()) return false;
  const expectedUser = (process.env.ADMIN_USERNAME || '').trim();
  const expectedPass = (process.env.ADMIN_PASSWORD || '').trim();
  return safeEqual(String(username || '').trim(), expectedUser) &&
    safeEqual(String(password || ''), expectedPass);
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
  if (!isAuthConfigured()) return null;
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
    if (!safeEqual(parsed.sub, (process.env.ADMIN_USERNAME || '').trim())) {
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
