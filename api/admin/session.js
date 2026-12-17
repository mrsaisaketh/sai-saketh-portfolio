import { isAuthConfigured, verifyAdminRequest } from '../_lib/auth.js';
import { sendJson } from '../_lib/http.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const session = verifyAdminRequest(req);
  return sendJson(res, 200, {
    authenticated: Boolean(session),
    username: session?.username || null,
    authConfigured: isAuthConfigured(),
    storageConfigured: Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim()),
  });
}
