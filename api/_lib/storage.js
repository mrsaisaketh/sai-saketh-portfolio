import { del, list, put } from '@vercel/blob';

const CONFIG_PATH = 'portfolio/config.json';
const ALLOWED_IMAGE_TYPES = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};
const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_RESUME_BYTES = 3 * 1024 * 1024;

export function isStorageConfigured() {
  return Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim());
}

function cleanStr(val, maxLen) {
  if (typeof val !== 'string') return undefined;
  return val.trim().slice(0, maxLen);
}

function cleanUrl(val) {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim().slice(0, 300);
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return undefined;
}

export async function getPortfolioConfig() {
  if (!isStorageConfigured()) {
    return { configured: false, data: null };
  }

  try {
    const { blobs } = await list({ prefix: CONFIG_PATH, limit: 5 });
    const configBlob = blobs.find((b) => b.pathname === CONFIG_PATH) || blobs[0];
    if (!configBlob) {
      return { configured: true, data: {} };
    }

    const res = await fetch(`${configBlob.url}?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      return { configured: true, data: {} };
    }

    const parsed = await res.json().catch(() => ({}));
    return { configured: true, data: parsed && typeof parsed === 'object' ? parsed : {} };
  } catch {
    return { configured: true, data: {} };
  }
}

export async function savePortfolioUpdate({ profile, photo, resume, removePhoto, resetResume }) {
  if (!isStorageConfigured()) {
    throw Object.assign(
      new Error('Vercel Blob storage is not configured (missing BLOB_READ_WRITE_TOKEN).'),
      { statusCode: 503 }
    );
  }

  const { data: existing } = await getPortfolioConfig();
  const prevConfig = existing && typeof existing === 'object' ? existing : {};

  let nextPhotoUrl = prevConfig.profilePhotoUrl || '';
  let nextResumeUrl = prevConfig.resumeUrl || '';
  let nextResumeName = prevConfig.resumeFileName || 'Sai_Saketh_Resume.pdf';

  if (removePhoto) {
    if (nextPhotoUrl) {
      await del(nextPhotoUrl).catch(() => {});
    }
    nextPhotoUrl = '';
  }

  if (photo && photo.dataBase64) {
    const ext = ALLOWED_IMAGE_TYPES[photo.mimeType];
    if (!ext) {
      throw Object.assign(new Error('Unsupported photo format. Use JPG, PNG, or WebP.'), {
        statusCode: 400,
      });
    }

    const buffer = Buffer.from(String(photo.dataBase64), 'base64');
    if (!buffer.length || buffer.length > MAX_PHOTO_BYTES) {
      throw Object.assign(new Error('Profile photo must be between 1 byte and 2 MB.'), {
        statusCode: 400,
      });
    }

    const uploaded = await put(`portfolio/profile-photo-${Date.now()}${ext}`, buffer, {
      access: 'public',
      contentType: photo.mimeType,
      addRandomSuffix: true,
    });

    if (nextPhotoUrl && nextPhotoUrl !== uploaded.url) {
      await del(nextPhotoUrl).catch(() => {});
    }
    nextPhotoUrl = uploaded.url;
  }

  if (resetResume) {
    if (nextResumeUrl) {
      await del(nextResumeUrl).catch(() => {});
    }
    nextResumeUrl = '';
    nextResumeName = 'Sai_Saketh_Resume.pdf';
  }

  if (resume && resume.dataBase64) {
    if (resume.mimeType !== 'application/pdf') {
      throw Object.assign(new Error('Resume must be a PDF file.'), { statusCode: 400 });
    }

    const buffer = Buffer.from(String(resume.dataBase64), 'base64');
    if (!buffer.length || buffer.length > MAX_RESUME_BYTES) {
      throw Object.assign(new Error('Resume PDF must be between 1 byte and 3 MB.'), {
        statusCode: 400,
      });
    }

    if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      throw Object.assign(new Error('Invalid PDF file.'), { statusCode: 400 });
    }

    const safeFileName = (cleanStr(resume.fileName, 120) || 'Sai_Saketh_Resume.pdf').replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );

    const uploaded = await put(`portfolio/resume-${Date.now()}.pdf`, buffer, {
      access: 'public',
      contentType: 'application/pdf',
      addRandomSuffix: true,
    });

    if (nextResumeUrl && nextResumeUrl !== uploaded.url) {
      await del(nextResumeUrl).catch(() => {});
    }
    nextResumeUrl = uploaded.url;
    nextResumeName = safeFileName.toLowerCase().endsWith('.pdf')
      ? safeFileName
      : `${safeFileName}.pdf`;
  }

  const incoming = profile && typeof profile === 'object' ? profile : {};
  const nextConfig = {
    ...prevConfig,
    ...(cleanStr(incoming.name, 80) !== undefined ? { name: cleanStr(incoming.name, 80) } : {}),
    ...(cleanStr(incoming.fullName, 100) !== undefined
      ? { fullName: cleanStr(incoming.fullName, 100) }
      : {}),
    ...(cleanStr(incoming.title, 140) !== undefined ? { title: cleanStr(incoming.title, 140) } : {}),
    ...(cleanStr(incoming.bio, 600) !== undefined ? { bio: cleanStr(incoming.bio, 600) } : {}),
    ...(cleanStr(incoming.aboutDetailed, 1500) !== undefined
      ? { aboutDetailed: cleanStr(incoming.aboutDetailed, 1500) }
      : {}),
    ...(cleanStr(incoming.email, 120) !== undefined ? { email: cleanStr(incoming.email, 120) } : {}),
    ...(cleanStr(incoming.phone, 40) !== undefined ? { phone: cleanStr(incoming.phone, 40) } : {}),
    ...(cleanStr(incoming.location, 120) !== undefined
      ? { location: cleanStr(incoming.location, 120) }
      : {}),
    ...(cleanUrl(incoming.github) !== undefined ? { github: cleanUrl(incoming.github) } : {}),
    ...(cleanUrl(incoming.linkedin) !== undefined ? { linkedin: cleanUrl(incoming.linkedin) } : {}),
    ...(typeof incoming.availableForHire === 'boolean'
      ? { availableForHire: incoming.availableForHire }
      : {}),
    profilePhotoUrl: nextPhotoUrl,
    resumeUrl: nextResumeUrl,
    resumeFileName: nextResumeName,
    updatedAt: new Date().toISOString(),
  };

  await put(CONFIG_PATH, JSON.stringify(nextConfig), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });

  return nextConfig;
}
