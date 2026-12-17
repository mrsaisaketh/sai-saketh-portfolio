import { sendJson } from './_lib/http.js';
import { getPortfolioConfig } from './_lib/storage.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const result = await getPortfolioConfig();
  return sendJson(res, 200, result);
}
