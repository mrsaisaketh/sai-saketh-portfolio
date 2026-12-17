import { getPortfolioConfig } from './_lib/storage.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end('Method not allowed');
    return;
  }

  try {
    const { data } = await getPortfolioConfig();
    const resumeUrl = data?.resumeUrl;
    if (!resumeUrl) {
      res.statusCode = 302;
      res.setHeader('Location', '/Sai_Saketh_Resume.pdf');
      res.end();
      return;
    }

    const upstream = await fetch(resumeUrl, { cache: 'no-store' });
    if (!upstream.ok) {
      res.statusCode = 302;
      res.setHeader('Location', '/Sai_Saketh_Resume.pdf');
      res.end();
      return;
    }

    const arrayBuffer = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileName = (data?.resumeFileName || 'Sai_Saketh_Resume.pdf').replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );
    const inline = req.url?.includes('mode=inline');

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${inline ? 'inline' : 'attachment'}; filename="${fileName}"`
    );
    res.setHeader('Cache-Control', 'no-store');
    res.end(buffer);
  } catch {
    res.statusCode = 302;
    res.setHeader('Location', '/Sai_Saketh_Resume.pdf');
    res.end();
  }
}
