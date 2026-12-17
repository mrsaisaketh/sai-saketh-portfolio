const DB_NAME = 'sai_portfolio_local_overrides';
const STORE_NAME = 'overrides';
const RECORD_KEY = 'active';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export async function loadLocalOverrides() {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(RECORD_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveLocalOverrides({
  profile,
  photoFile,
  resumeFile,
  removePhoto,
  resetResume,
}) {
  const existing = (await loadLocalOverrides()) || {};

  let profilePhotoUrl = existing.profilePhotoUrl || '';
  if (removePhoto) {
    profilePhotoUrl = '';
  } else if (photoFile) {
    profilePhotoUrl = await fileToDataUrl(photoFile);
  }

  let resumeDataUrl = existing.resumeDataUrl || '';
  let resumeFileName = existing.resumeFileName || 'Sai_Saketh_Resume.pdf';
  if (resetResume) {
    resumeDataUrl = '';
    resumeFileName = 'Sai_Saketh_Resume.pdf';
  } else if (resumeFile) {
    resumeDataUrl = await fileToDataUrl(resumeFile);
    resumeFileName = resumeFile.name || 'Sai_Saketh_Resume.pdf';
  }

  const next = {
    ...existing,
    ...(profile || {}),
    profilePhotoUrl,
    resumeDataUrl,
    resumeFileName,
    updatedAt: new Date().toISOString(),
  };

  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(next, RECORD_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  return next;
}
