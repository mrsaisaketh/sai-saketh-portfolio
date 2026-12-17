import React, { useEffect, useState, useCallback } from 'react';
import {
  ShieldCheck,
  Lock,
  Upload,
  FileText,
  Image as ImageIcon,
  Save,
  LogOut,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Trash2,
  Download,
  User,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { saveLocalOverrides } from '../utils/localOverrides';

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const MAX_RESUME_BYTES = 3 * 1024 * 1024;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx !== -1 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export default function AdminPage({ onNavigateHome }) {
  const { profile, refreshPortfolio } = usePortfolio();

  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [storageConfigured, setStorageConfigured] = useState(true);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [formState, setFormState] = useState({
    name: profile.name,
    fullName: profile.fullName,
    title: profile.title,
    bio: profile.bio,
    aboutDetailed: profile.aboutDetailed,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    github: profile.github,
    linkedin: profile.linkedin,
    availableForHire: profile.availableForHire,
  });

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState('');
  const [removePhoto, setRemovePhoto] = useState(false);

  const [selectedResume, setSelectedResume] = useState(null);
  const [resetResume, setResetResume] = useState(false);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  useEffect(() => {
    setFormState({
      name: profile.name,
      fullName: profile.fullName,
      title: profile.title,
      bio: profile.bio,
      aboutDetailed: profile.aboutDetailed,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      github: profile.github,
      linkedin: profile.linkedin,
      availableForHire: profile.availableForHire,
    });
  }, [profile]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const checkSession = useCallback(async () => {
    setCheckingSession(true);
    try {
      const res = await fetch('/api/admin/session', { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      setAuthenticated(Boolean(data.authenticated));
      setAuthConfigured(data.authConfigured !== false);
      setStorageConfigured(data.storageConfigured !== false);
    } catch {
      setAuthenticated(false);
    } finally {
      setCheckingSession(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials.');
      }
      setPassword('');
      await checkSession();
      await refreshPortfolio();
    } catch (err) {
      setLoginError(err?.message || 'Sign in failed.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setAuthenticated(false);
    setSaveMessage(null);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setSaveMessage({ type: 'error', text: 'Please select a JPG, PNG, or WebP image.' });
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setSaveMessage({ type: 'error', text: 'Profile photo must be 2 MB or smaller.' });
      return;
    }
    if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    setSelectedPhoto(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
    setRemovePhoto(false);
    setSaveMessage(null);
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setSaveMessage({ type: 'error', text: 'Please upload a PDF file for your resume.' });
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setSaveMessage({ type: 'error', text: 'Resume PDF must be 3 MB or smaller.' });
      return;
    }
    setSelectedResume(file);
    setResetResume(false);
    setSaveMessage(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage(null);

    try {
      if (storageConfigured) {
        const payload = {
          profile: formState,
          removePhoto,
          resetResume,
        };

        if (selectedPhoto) {
          payload.photo = {
            fileName: selectedPhoto.name,
            mimeType: selectedPhoto.type,
            dataBase64: await fileToBase64(selectedPhoto),
          };
        }

        if (selectedResume) {
          payload.resume = {
            fileName: selectedResume.name,
            mimeType: selectedResume.type,
            dataBase64: await fileToBase64(selectedResume),
          };
        }

        const res = await fetch('/api/admin/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Could not save changes.');
        }

        setSaveMessage({
          type: 'success',
          text: 'Profile & Resume published! Visitors on mrsaisaketh.vercel.app will now see your latest changes.',
        });
      } else {
        await saveLocalOverrides({
          profile: formState,
          photoFile: selectedPhoto,
          resumeFile: selectedResume,
          removePhoto,
          resetResume,
        });

        setSaveMessage({
          type: 'success',
          text: 'Saved in this browser! Connect Vercel Blob in Vercel Dashboard (Storage → Blob → Connect to Project) and redeploy to publish globally to all visitors.',
        });
      }

      setSelectedPhoto(null);
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
        setPhotoPreviewUrl('');
      }
      setRemovePhoto(false);
      setSelectedResume(null);
      setResetResume(false);

      await refreshPortfolio();
    } catch (err) {
      setSaveMessage({ type: 'error', text: err?.message || 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const activePhotoSrc = removePhoto ? '' : (photoPreviewUrl || profile.profilePhotoUrl);

  return (
    <div className="min-h-screen bg-white dark:bg-[#07110C] text-slate-900 dark:text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/50">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#74C69D] flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white">
                Portfolio Admin Panel
              </h1>
              <p className="text-xs font-mono text-[#2D6A4F] dark:text-[#74C69D]">
                Private management for profile &amp; resume
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs font-semibold text-[#1B4332] dark:text-[#D8F3DC] hover:border-[#2D6A4F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Portfolio</span>
            </button>
            {authenticated && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-semibold text-rose-300 hover:text-white hover:border-rose-400 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>

        {checkingSession ? (
          <div className="py-20 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="w-5 h-5 animate-spin text-[#1B4332]" />
            <span>Checking admin session…</span>
          </div>
        ) : !authenticated ? (
          <div className="max-w-md mx-auto pt-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-card-soft space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#74C69D] flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold font-display text-slate-900 dark:text-white">
                    Admin Sign In
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Enter your administrator credentials
                  </p>
                </div>
              </div>

              {!authConfigured && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
                  <p className="font-bold">Server Environment Setup Required</p>
                  <p>
                    Add <code className="font-mono bg-amber-100 px-1 rounded">ADMIN_USERNAME</code> and{' '}
                    <code className="font-mono bg-amber-100 px-1 rounded">ADMIN_PASSWORD</code> in your Vercel Project Environment Variables.
                  </p>
                </div>
              )}

              {loginError && (
                <div role="alert" className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="admin-username" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Username
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full px-4 py-3 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#1B4332]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full px-4 py-3 pr-10 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#1B4332]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loginLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                  <span>{loginLoading ? 'Signing In...' : 'Sign In'}</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50">
              <div className="space-y-0.5">
                <p className="text-xs font-mono text-slate-700 dark:text-slate-200">
                  {storageConfigured
                    ? 'Cloud Sync: Connected (Vercel Blob — visible to all visitors)'
                    : 'Storage: Browser-only (BLOB_READ_WRITE_TOKEN missing in Vercel Production Env)'}
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Select a photo or resume PDF below, then click Save &amp; Publish Changes.
                </p>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary inline-flex items-center gap-2 disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>{saving ? 'Saving...' : 'Save & Publish Changes'}</span>
              </button>
            </div>

            {saveMessage && (
              <div
                role={saveMessage.type === 'error' ? 'alert' : 'status'}
                className={`p-4 rounded-2xl text-xs font-medium flex items-center gap-2.5 ${
                  saveMessage.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {saveMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{saveMessage.text}</span>
              </div>
            )}

            {/* Uploads Grid: Profile Photo & Resume PDF */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Profile Photo Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 shadow-card-soft space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold font-display flex items-center gap-2 text-slate-900 dark:text-white">
                    <ImageIcon className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" />
                    <span>Profile Photo</span>
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">JPG, PNG, WebP · Max 2 MB</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-[#0B1913] border-2 border-[#2D6A4F]/60 overflow-hidden flex items-center justify-center shrink-0">
                    {activePhotoSrc ? (
                      <img
                        src={activePhotoSrc}
                        alt="Profile preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-[#74C69D]" />
                    )}
                  </div>

                  <div className="space-y-2 flex-1 min-w-0">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-semibold text-[#D8F3DC] hover:bg-[#1B4332] cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5 text-[#74C69D]" />
                      <span>{selectedPhoto ? 'Change Photo' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>

                    {selectedPhoto && (
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[11px] font-mono text-[#2D6A4F] dark:text-[#74C69D] truncate">
                          Selected: {selectedPhoto.name}
                        </p>
                        <button
                          type="submit"
                          disabled={saving}
                          className="px-3 py-1 rounded-lg bg-[#1B4332] text-white text-[11px] font-semibold hover:bg-[#2D6A4F] disabled:opacity-50"
                        >
                          {saving ? 'Saving...' : 'Save Photo Now'}
                        </button>
                      </div>
                    )}

                    {(profile.profilePhotoUrl || selectedPhoto) && !removePhoto && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPhoto(null);
                          if (photoPreviewUrl) {
                            URL.revokeObjectURL(photoPreviewUrl);
                            setPhotoPreviewUrl('');
                          }
                          setRemovePhoto(true);
                        }}
                        className="block text-[11px] font-mono text-rose-600 dark:text-rose-400 hover:underline"
                      >
                        <Trash2 className="w-3 h-3 inline mr-1" />
                        Remove photo
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Resume PDF Card */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 shadow-card-soft space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold font-display flex items-center gap-2 text-slate-900 dark:text-white">
                    <FileText className="w-4 h-4 text-[#2D6A4F] dark:text-[#74C69D]" />
                    <span>Resume PDF</span>
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">PDF · Max 3 MB</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {selectedResume
                        ? selectedResume.name
                        : resetResume
                        ? 'Sai_Saketh_Resume.pdf (Default)'
                        : profile.resumeFileName}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {selectedResume
                        ? 'Pending upload — click Save to publish'
                        : profile.isCustomResume && !resetResume
                        ? 'Live custom uploaded PDF'
                        : 'Default portfolio PDF'}
                    </p>
                  </div>
                  <a
                    href={profile.resumeDownloadUrl}
                    download={profile.resumeFileName}
                    className="p-2 rounded-xl bg-[#0B1913] text-[#74C69D] border border-[#2D6A4F]/60 hover:text-white shrink-0"
                    title="Download current resume"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-semibold text-[#D8F3DC] hover:bg-[#1B4332] cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5 text-[#74C69D]" />
                    <span>{selectedResume ? 'Change PDF' : 'Upload New Resume PDF'}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleResumeChange}
                      className="sr-only"
                    />
                  </label>

                  {profile.isCustomResume && !resetResume && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedResume(null);
                        setResetResume(true);
                      }}
                      className="text-[11px] font-mono text-rose-600 dark:text-rose-400 hover:underline"
                    >
                      Reset to default PDF
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Profile Details Form */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 shadow-card-soft space-y-5">
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                Profile Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="prof-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Display Name (Hero)
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-fullname" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Full Name
                  </label>
                  <input
                    id="prof-fullname"
                    type="text"
                    value={formState.fullName}
                    onChange={(e) => setFormState((p) => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="prof-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Headline / Title
                  </label>
                  <input
                    id="prof-title"
                    type="text"
                    value={formState.title}
                    onChange={(e) => setFormState((p) => ({ ...p, title: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="prof-bio" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Hero Bio
                  </label>
                  <textarea
                    id="prof-bio"
                    rows={3}
                    value={formState.bio}
                    onChange={(e) => setFormState((p) => ({ ...p, bio: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs resize-y"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="prof-about" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    About Detailed Overview
                  </label>
                  <textarea
                    id="prof-about"
                    rows={4}
                    value={formState.aboutDetailed}
                    onChange={(e) => setFormState((p) => ({ ...p, aboutDetailed: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs resize-y"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Email
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Phone
                  </label>
                  <input
                    id="prof-phone"
                    type="text"
                    value={formState.phone}
                    onChange={(e) => setFormState((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-location" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Location
                  </label>
                  <input
                    id="prof-location"
                    type="text"
                    value={formState.location}
                    onChange={(e) => setFormState((p) => ({ ...p, location: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prof-github" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    GitHub URL
                  </label>
                  <input
                    id="prof-github"
                    type="url"
                    value={formState.github}
                    onChange={(e) => setFormState((p) => ({ ...p, github: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="prof-linkedin" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    LinkedIn URL
                  </label>
                  <input
                    id="prof-linkedin"
                    type="url"
                    value={formState.linkedin}
                    onChange={(e) => setFormState((p) => ({ ...p, linkedin: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-xs"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formState.availableForHire}
                  onChange={(e) => setFormState((p) => ({ ...p, availableForHire: e.target.checked }))}
                  className="rounded border-slate-300 text-[#1B4332] focus:ring-[#1B4332]"
                />
                <span>Show "Available for Full-Stack &amp; AI Roles" badge in Hero</span>
              </label>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>{saving ? 'Saving & Publishing...' : 'Save & Publish Changes'}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
