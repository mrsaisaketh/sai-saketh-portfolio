import { sendJson } from './_lib/http.js';
import { getPortfolioConfig } from './_lib/storage.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const result = await getPortfolioConfig();
  if (result?.data && typeof result.data === 'object') {
    const version = encodeURIComponent(result.data.updatedAt || Date.now());
    const hasPhoto = Boolean(result.data.profilePhotoUrl);
    const hasResume = Boolean(result.data.resumeUrl);
    return sendJson(res, 200, {
      configured: result.configured,
      data: {
        ...result.data,
        profilePhotoUrl: hasPhoto ? `/api/photo?v=${version}` : '',
        resumeUrl: hasResume ? `/api/resume?mode=inline&v=${version}` : '',
      },
    });
  }

  return sendJson(res, 200, result);
}
