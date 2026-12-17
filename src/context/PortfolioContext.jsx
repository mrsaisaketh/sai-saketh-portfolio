import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import { loadLocalOverrides } from '../utils/localOverrides';

const PortfolioContext = createContext({
  profile: {
    ...defaultPersonalInfo,
    profilePhotoUrl: '',
    resumeFileName: 'Sai_Saketh_Resume.pdf',
    resumeDownloadUrl: defaultPersonalInfo.resumeUrl,
    isCustomResume: false,
    updatedAt: null,
  },
  refreshPortfolio: async () => {},
});

function dataUrlToBlobUrl(dataUrl) {
  try {
    const [meta, base64] = String(dataUrl).split(',');
    const mime = meta.match(/data:([^;]+)/)?.[1] || 'application/pdf';
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  } catch {
    return '';
  }
}

function mergeProfile(overrides, localFallback = null) {
  const source = overrides && typeof overrides === 'object' ? overrides : localFallback;
  if (!source || typeof source !== 'object') {
    return {
      ...defaultPersonalInfo,
      profilePhotoUrl: '',
      resumeFileName: 'Sai_Saketh_Resume.pdf',
      resumeDownloadUrl: defaultPersonalInfo.resumeUrl,
      isCustomResume: false,
      updatedAt: null,
    };
  }

  let resumePreviewUrl = defaultPersonalInfo.resumeUrl;
  let resumeDownloadUrl = defaultPersonalInfo.resumeUrl;
  let isCustomResume = false;

  if (source.resumeUrl) {
    resumePreviewUrl = source.resumeUrl;
    resumeDownloadUrl = '/api/resume';
    isCustomResume = true;
  } else if (source.resumeDataUrl) {
    const blobUrl = dataUrlToBlobUrl(source.resumeDataUrl);
    if (blobUrl) {
      resumePreviewUrl = blobUrl;
      resumeDownloadUrl = blobUrl;
      isCustomResume = true;
    }
  }

  return {
    ...defaultPersonalInfo,
    name: source.name || defaultPersonalInfo.name,
    fullName: source.fullName || defaultPersonalInfo.fullName,
    title: source.title || defaultPersonalInfo.title,
    bio: source.bio || defaultPersonalInfo.bio,
    aboutDetailed: source.aboutDetailed || defaultPersonalInfo.aboutDetailed,
    email: source.email || defaultPersonalInfo.email,
    phone: source.phone || defaultPersonalInfo.phone,
    location: source.location || defaultPersonalInfo.location,
    github: source.github || defaultPersonalInfo.github,
    linkedin: source.linkedin || defaultPersonalInfo.linkedin,
    availableForHire:
      typeof source.availableForHire === 'boolean'
        ? source.availableForHire
        : defaultPersonalInfo.availableForHire,
    profilePhotoUrl: source.profilePhotoUrl || '',
    resumeUrl: resumePreviewUrl,
    resumeDownloadUrl,
    resumeFileName: source.resumeFileName || 'Sai_Saketh_Resume.pdf',
    isCustomResume,
    updatedAt: source.updatedAt || null,
  };
}

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(() => mergeProfile(null));

  const refreshPortfolio = useCallback(async () => {
    try {
      const response = await fetch('/api/portfolio', { cache: 'no-store' });
      const payload = response.ok ? await response.json().catch(() => null) : null;
      if (payload?.configured && payload?.data) {
        setProfile(mergeProfile(payload.data));
        return;
      }
    } catch {
      // Fall through to local browser fallback.
    }

    const local = await loadLocalOverrides();
    if (local) {
      setProfile(mergeProfile(null, local));
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider value={{ profile, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
