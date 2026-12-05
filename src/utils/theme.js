const STORAGE_KEY = 'color-scheme';

function getDefaultScheme() {
  return 'light';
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
  return getStoredScheme() ?? getDefaultScheme();
}

export function applyColorScheme(storedScheme) {
  if (typeof document === 'undefined') return;
  const effective = storedScheme ?? getDefaultScheme();
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = effective;
  }
  document.documentElement.classList.toggle('dark', effective === 'dark');
}

export function toggleColorScheme() {
  const currentRendered = getResolvedScheme();
  const nextTarget = currentRendered === 'dark' ? 'light' : 'dark';

  try {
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

  const handleStorageChange = (e) => {
    if (e.key === STORAGE_KEY) {
      const stored = getStoredScheme();
      applyColorScheme(stored);
      onChange(stored ?? getDefaultScheme());
    }
  };

  window.addEventListener('storage', handleStorageChange);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}
