import { verifyAdminRequest } from '../_lib/auth.js';
import { readJsonBody, sendJson } from '../_lib/http.js';
import { savePortfolioUpdate } from '../_lib/storage.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const session = verifyAdminRequest(req);
  if (!session) {
    return sendJson(res, 401, { error: 'Unauthorized. Please sign in as admin.' });
  }

  try {
    const body = await readJsonBody(req, 4.5 * 1024 * 1024);
    const updated = await savePortfolioUpdate({
      profile: body?.profile,
      photo: body?.photo,
      resume: body?.resume,
      removePhoto: Boolean(body?.removePhoto),
      resetResume: Boolean(body?.resetResume),
    });
    return sendJson(res, 200, { ok: true, data: updated });
  } catch (err) {
    return sendJson(res, err?.statusCode || 500, {
      error: err?.message || 'Failed to update portfolio.',
    });
  }
}
