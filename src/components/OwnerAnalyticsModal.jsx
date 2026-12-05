import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  X,
  Lock,
  Users,
  Eye,
  Calendar,
  TrendingUp,
  RefreshCw,
  LogOut,
  Monitor,
  Smartphone,
  Tablet,
  AlertCircle,
  EyeOff,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  OWNER_EMAIL,
} from '../lib/firebase';
import {
  fetchOwnerAnalytics,
  isAuthorizedOwner,
  isOwnerIgnoredInBrowser,
  setOwnerIgnoredInBrowser,
} from '../services/visitorTracker';

function DeviceIcon({ type }) {
  if (type === 'mobile') return <Smartphone className="w-3.5 h-3.5 text-[#1B4332] dark:text-[#74C69D]" />;
  if (type === 'tablet') return <Tablet className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#52B788]" />;
  return <Monitor className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />;
}

function formatVisitTime(date) {
  if (!date) return 'Just now';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function formatAuthError(error) {
  const code = error?.code || '';
  if (code === 'auth/unauthorized-domain') {
    return `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Add it in Firebase Console -> Authentication -> Settings -> Authorized domains.`;
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Sign-in popup was closed before completing authentication.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email or password.';
  }
  return error?.message || 'Authentication failed. Please try again.';
}

export default function OwnerAnalyticsModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [user, setUser] = useState(() => (auth ? auth.currentUser : null));
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [analytics, setAnalytics] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState('');
  const [ignoreMyBrowser, setIgnoreMyBrowser] = useState(() => isOwnerIgnoredInBrowser());

  // Sync native <dialog> open/close state with showModal().
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive enhancement light-dismiss fallback when <dialog closedby> is unsupported.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const rejectUnauthorizedUser = useCallback(async (candidateUser) => {
    const wrongEmail = candidateUser?.email?.trim().toLowerCase() !== OWNER_EMAIL;
    await signOut(auth);
    setUser(null);
    setAuthError(
      wrongEmail
        ? `Access denied. Sign in with the owner account (${OWNER_EMAIL}).`
        : 'Please verify your owner email address (or use Google Sign-In) before viewing analytics.'
    );
  }, []);

  // Listen to Firebase Auth state only while Firebase is configured.
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser && !isAuthorizedOwner(currentUser)) {
        await rejectUnauthorizedUser(currentUser);
      } else {
        setUser(currentUser);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, [rejectUnauthorizedUser]);

  const loadAnalytics = useCallback(async () => {
    if (!user || !isAuthorizedOwner(user)) return;
    setLoadingStats(true);
    setStatsError('');
    try {
      const data = await fetchOwnerAnalytics();
      setAnalytics(data);
    } catch (err) {
      setStatsError(err?.message || 'Unable to load visitor analytics.');
    } finally {
      setLoadingStats(false);
    }
  }, [user]);

  useEffect(() => {
    if (isOpen && user && isAuthorizedOwner(user)) {
      loadAnalytics();
    }
  }, [isOpen, user, loadAnalytics]);

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handleGoogleSignIn = async () => {
    if (!auth || !googleProvider) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedOwner(result.user)) {
        await rejectUnauthorizedUser(result.user);
      }
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    if (!auth) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      const result = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (!isAuthorizedOwner(result.user)) {
        await rejectUnauthorizedUser(result.user);
      } else {
        setPassword('');
      }
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    setAnalytics(null);
    setStatsError('');
  };

  const handleToggleIgnoreBrowser = () => {
    const next = !ignoreMyBrowser;
    setOwnerIgnoredInBrowser(next);
    setIgnoreMyBrowser(next);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="owner-analytics-title"
      onClose={handleDialogClose}
      data-lenis-prevent
      className="w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] m-auto p-0 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-2xl text-slate-900 dark:text-slate-100 overflow-y-auto"
    >
      <div className="p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] text-[#D8F3DC] flex items-center justify-center shadow-glow-primary shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 id="owner-analytics-title" className="text-xl sm:text-2xl font-extrabold font-display text-slate-900 dark:text-white">
                Owner Visitor Analytics
              </h1>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Private telemetry · Visible to {OWNER_EMAIL} only
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close analytics dialog"
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {!isFirebaseConfigured ? (
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-3 text-xs text-amber-950">
            <div className="flex items-center gap-2 font-bold text-sm">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Firebase Environment Variables Not Configured</span>
            </div>
            <p className="leading-relaxed text-amber-900">
              Add your Firebase Web App credentials to <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono">.env</code> locally (and in Vercel/Netlify Environment Variables) to activate visitor tracking:
            </p>
            <ul className="list-disc pl-5 space-y-1 font-mono text-[11px] text-amber-900">
              <li>VITE_FIREBASE_API_KEY</li>
              <li>VITE_FIREBASE_AUTH_DOMAIN</li>
              <li>VITE_FIREBASE_PROJECT_ID</li>
              <li>VITE_FIREBASE_APP_ID</li>
              <li>VITE_OWNER_EMAIL (default: {OWNER_EMAIL})</li>
            </ul>
          </div>
        ) : !authReady ? (
          <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#1B4332] dark:text-[#74C69D]" />
            <span>Checking authentication…</span>
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto space-y-5 py-2">
            <div className="p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
              <Lock className="w-4 h-4 text-[#1B4332] dark:text-[#74C69D] shrink-0 mt-0.5" />
              <p>
                Visitor counts are protected by Cloud Firestore Security Rules. Sign in as <strong className="text-slate-900 dark:text-white">{OWNER_EMAIL}</strong> to view your metrics.
              </p>
            </div>

            {authError && (
              <div role="alert" className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authLoading}
              className="w-full py-3 px-4 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC] font-semibold text-xs hover:bg-[#1B4332] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              <span>Sign In with Google</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200 dark:border-[#2D6A4F]/40" />
              <span className="px-3 text-[10px] font-mono uppercase text-slate-400">or email & password</span>
              <div className="flex-grow border-t border-slate-200 dark:border-[#2D6A4F]/40" />
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="owner-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Owner Email
                </label>
                <input
                  id="owner-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="owner-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="owner-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#1B4332]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary disabled:opacity-50"
              >
                Sign In
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Owner Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60">
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-[#2D6A4F] dark:bg-[#52B788]" />
                <span className="font-medium">{user.email}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[11px] font-medium text-slate-700 dark:text-slate-200 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={ignoreMyBrowser}
                    onChange={handleToggleIgnoreBrowser}
                    className="rounded border-slate-300 text-[#1B4332] focus:ring-[#1B4332]"
                  />
                  <span>Exclude this browser</span>
                </label>

                <button
                  type="button"
                  onClick={loadAnalytics}
                  disabled={loadingStats}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-[#1B4332] hover:text-[#1B4332] dark:hover:text-[#74C69D] transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1913] border border-slate-200 dark:border-[#2D6A4F]/60 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {statsError && (
              <div role="alert" className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{statsError}</span>
              </div>
            )}

            {/* KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#D8F3DC]">
                <div className="flex items-center justify-between text-xs font-medium text-[#B7E4C7] mb-1.5">
                  <span>Unique Members</span>
                  <Users className="w-4 h-4 text-[#74C69D]" />
                </div>
                <p className="text-2xl font-black font-display text-white">
                  {loadingStats && !analytics ? '—' : (analytics?.uniqueMembers ?? 0).toLocaleString()}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  <span>Total Visits</span>
                  <Eye className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" />
                </div>
                <p className="text-2xl font-black font-display text-slate-900 dark:text-white">
                  {loadingStats && !analytics ? '—' : (analytics?.totalVisits ?? 0).toLocaleString()}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  <span>Today</span>
                  <Calendar className="w-4 h-4 text-[#1B4332] dark:text-[#52B788]" />
                </div>
                <p className="text-2xl font-black font-display text-slate-900 dark:text-white">
                  {loadingStats && !analytics ? '—' : (analytics?.todayVisits ?? 0).toLocaleString()}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                  <span>Last 7 Days</span>
                  <TrendingUp className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" />
                </div>
                <p className="text-2xl font-black font-display text-slate-900 dark:text-white">
                  {loadingStats && !analytics ? '—' : (analytics?.weekVisits ?? 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Recent Visit Activity */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Recent Visit Sessions (Latest 25)
              </h2>

              {loadingStats && !analytics ? (
                <div className="py-8 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#1B4332] dark:text-[#74C69D]" />
                  <span>Loading visitor logs…</span>
                </div>
              ) : analytics?.recentVisits?.length ? (
                <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                  {analytics.recentVisits.map((visit) => (
                    <div
                      key={visit.id}
                      className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <DeviceIcon type={visit.deviceType} />
                        <span className="font-mono text-slate-800 dark:text-slate-200 truncate">{visit.path}</span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-mono truncate max-w-[180px]">
                          {visit.referrer}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        {visit.screen && <span>{visit.screen}</span>}
                        <span>{formatVisitTime(visit.visitedAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400">
                  No visits recorded yet.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
