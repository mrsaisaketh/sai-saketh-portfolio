const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getResolvedScheme() {
  return getStoredScheme() ?? getSystemScheme();
}

export function applyColorScheme(storedScheme) {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = storedScheme ?? 'light dark';
  }
  const effective = storedScheme ?? getSystemScheme();
  document.documentElement.classList.toggle('dark', effective === 'dark');
}

export function toggleColorScheme() {
  const currentRendered = getResolvedScheme();
  const nextTarget = currentRendered === 'dark' ? 'light' : 'dark';
  const systemScheme = getSystemScheme();

  try {
    if (nextTarget === systemScheme) {
      localStorage.removeItem(STORAGE_KEY);
      applyColorScheme(null);
      return systemScheme;
    }
    localStorage.setItem(STORAGE_KEY, nextTarget);
    applyColorScheme(nextTarget);
    return nextTarget;
  } catch {
    applyColorScheme(nextTarget);
    return nextTarget;
  }
}

export function subscribeThemeChanges(onChange) {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
  const handleSystemChange = () => {
    const stored = getStoredScheme();
    applyColorScheme(stored);
    onChange(stored ?? getSystemScheme());
  };

  const handleStorageChange = (e) => {
    if (e.key === STORAGE_KEY) {
      const stored = getStoredScheme();
      applyColorScheme(stored);
      onChange(stored ?? getSystemScheme());
    }
  };

  mediaQuery?.addEventListener?.('change', handleSystemChange);
  window.addEventListener('storage', handleStorageChange);

  return () => {
    mediaQuery?.removeEventListener?.('change', handleSystemChange);
    window.removeEventListener('storage', handleStorageChange);
  };
}
