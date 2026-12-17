import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { personalInfo as defaultPersonalInfo } from '../data/portfolioData';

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

function mergeProfile(overrides) {
  if (!overrides || typeof overrides !== 'object') {
    return {
      ...defaultPersonalInfo,
      profilePhotoUrl: '',
      resumeFileName: 'Sai_Saketh_Resume.pdf',
      resumeDownloadUrl: defaultPersonalInfo.resumeUrl,
      isCustomResume: false,
      updatedAt: null,
    };
  }

  const hasCustomResume = Boolean(overrides.resumeUrl);
  return {
    ...defaultPersonalInfo,
    name: overrides.name || defaultPersonalInfo.name,
    fullName: overrides.fullName || defaultPersonalInfo.fullName,
    title: overrides.title || defaultPersonalInfo.title,
    bio: overrides.bio || defaultPersonalInfo.bio,
    aboutDetailed: overrides.aboutDetailed || defaultPersonalInfo.aboutDetailed,
    email: overrides.email || defaultPersonalInfo.email,
    phone: overrides.phone || defaultPersonalInfo.phone,
    location: overrides.location || defaultPersonalInfo.location,
    github: overrides.github || defaultPersonalInfo.github,
    linkedin: overrides.linkedin || defaultPersonalInfo.linkedin,
    availableForHire:
      typeof overrides.availableForHire === 'boolean'
        ? overrides.availableForHire
        : defaultPersonalInfo.availableForHire,
    profilePhotoUrl: overrides.profilePhotoUrl || '',
    resumeUrl: hasCustomResume ? overrides.resumeUrl : defaultPersonalInfo.resumeUrl,
    resumeDownloadUrl: hasCustomResume ? '/api/resume' : defaultPersonalInfo.resumeUrl,
    resumeFileName: overrides.resumeFileName || 'Sai_Saketh_Resume.pdf',
    isCustomResume: hasCustomResume,
    updatedAt: overrides.updatedAt || null,
  };
}

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(() => mergeProfile(null));

  const refreshPortfolio = useCallback(async () => {
    try {
      const response = await fetch('/api/portfolio', { cache: 'no-store' });
      if (!response.ok) return;
      const payload = await response.json().catch(() => null);
      if (payload?.data) {
        setProfile(mergeProfile(payload.data));
      }
    } catch {
      // Fall back silently to static portfolioData.js defaults.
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
