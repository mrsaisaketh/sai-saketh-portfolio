import { getPortfolioConfig, readBlobBuffer } from './_lib/storage.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end('Method not allowed');
    return;
  }

  try {
    const { data } = await getPortfolioConfig();
    const photoUrl = data?.profilePhotoUrl;
    if (!photoUrl) {
      res.statusCode = 404;
      res.end('No profile photo uploaded');
      return;
    }

    const blob = await readBlobBuffer(photoUrl);
    if (!blob) {
      res.statusCode = 404;
      res.end('Profile photo unavailable');
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', data?.profilePhotoType || blob.contentType || 'image/jpeg');
    res.setHeader('Cache-Control', 'no-store');
    res.end(blob.buffer);
  } catch {
    res.statusCode = 500;
    res.end('Failed to load profile photo');
  }
}
