import {
  buildSessionCookie,
  createSessionToken,
  isAuthConfigured,
  verifyCredentials,
} from '../_lib/auth.js';
import { readJsonBody, sendJson } from '../_lib/http.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  if (!isAuthConfigured()) {
    return sendJson(res, 503, {
      error:
        'Admin credentials are not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD in Vercel Environment Variables (or local .env).',
    });
  }

  try {
    const body = await readJsonBody(req, 64 * 1024);
    const username = String(body?.username || '').trim();
    const password = String(body?.password || '').trim();

    if (!username || !password) {
      return sendJson(res, 400, { error: 'Username and password are required.' });
    }

    if (!verifyCredentials(username, password)) {
      return sendJson(res, 401, { error: 'Invalid username or password.' });
    }

    const token = createSessionToken(username);
    return sendJson(
      res,
      200,
      { ok: true, username },
      { 'Set-Cookie': buildSessionCookie(token, req) }
    );
  } catch (err) {
    return sendJson(res, err?.statusCode || 500, {
      error: err?.message || 'Unable to sign in.',
    });
  }
}
