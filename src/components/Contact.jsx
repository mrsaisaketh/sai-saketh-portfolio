import React, { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const DEFAULT_WEB3FORMS_ACCESS_KEY = '1ac6eeac-ef87-4dd7-b3bc-2455f98a1645';
const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_ACCESS_KEY
).trim();
const EMAILJS_SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
const EMAILJS_PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();

const hasWeb3FormsConfig = Boolean(WEB3FORMS_ACCESS_KEY);
const hasEmailJsConfig = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

const REQUEST_TIMEOUT_MS = 12000;

async function sendViaWeb3Forms({ name, email, subject, message, honey }) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name,
        email,
        replyto: email,
        from_name: 'Sai Saketh Portfolio',
        subject: subject || `New Portfolio Message from ${name}`,
        message,
        botcheck: Boolean(honey),
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to deliver your message right now.');
    }
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out. Please try again or use the direct email link below.');
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function sendViaEmailJs({ name, email, subject, message, toEmail }) {
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => {
      reject(new Error('Email service timed out. Please try again or use the direct email link below.'));
    }, REQUEST_TIMEOUT_MS);
  });

  try {
    await Promise.race([
      emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject: subject || `New Portfolio Message from ${name}`,
          message,
          to_email: toEmail,
        },
        EMAILJS_PUBLIC_KEY
      ),
      timeoutPromise,
    ]);
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export default function Contact() {
  const { profile } = usePortfolio();
  const formRef = useRef(null);
  const successDialogRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [lastSenderName, setLastSenderName] = useState('');

  // Sync native <dialog> popup state with showModal().
  useEffect(() => {
    const dialog = successDialogRef.current;
    if (!dialog) return;

    if (successOpen && !dialog.open) {
      dialog.showModal();
    } else if (!successOpen && dialog.open) {
      dialog.close();
    }
  }, [successOpen]);

  // Progressive-enhancement light-dismiss fallback when <dialog closedby> is unsupported.
  useEffect(() => {
    const dialog = successDialogRef.current;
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

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      formData.subject || `Portfolio Contact from ${formData.name || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSuccessClose = () => {
    if (successDialogRef.current) {
      successDialogRef.current.returnValue = '';
    }
    setSuccessOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    if (!hasWeb3FormsConfig && !hasEmailJsConfig) {
      console.warn('Contact form: set VITE_WEB3FORMS_ACCESS_KEY (or VITE_EMAILJS_*) in .env / hosting env vars.');
      setStatus({
        type: 'error',
        text: 'Direct form delivery is not active yet. Please send your message using your email app below.',
        showMailtoFallback: true,
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      if (hasWeb3FormsConfig) {
        await sendViaWeb3Forms({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          honey: formData.honey,
        });
      } else {
        await sendViaEmailJs({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          toEmail: profile.email,
        });
      }

      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      setLastSenderName(trimmedName);
      setStatus({ type: 'success', text: 'Message sent successfully! I will respond shortly.' });
      setFormData({ name: '', email: '', subject: '', message: '', honey: '' });
      setSuccessOpen(true);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.message || 'Could not send message automatically. Please use your email app below.',
        showMailtoFallback: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-white dark:bg-[#0B1711]/35 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#2D6A4F] dark:text-[#74C69D]">
              06 / Contact
            </p>
            <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">
              Start a Conversation
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Have an engineering role, project collaboration, or technical inquiry? Reach out directly below.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-xl bg-white dark:bg-[#0B1913]">
          <form ref={formRef} onSubmit={handleSubmit} method="POST" aria-labelledby="contact-form-heading" className="p-8 sm:p-10 space-y-5">
              <h3 id="contact-form-heading" className="text-xl font-extrabold text-slate-900 dark:text-white font-display">Send A Message</h3>
              {status && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`p-3.5 rounded-xl text-xs font-medium flex flex-col gap-2 ${status.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800' : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'}`}
                >
                  <div className="flex items-center gap-2.5">
                    {status.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> : <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />}
                    <span>{status.text}</span>
                  </div>
                  {status.showMailtoFallback && (
                    <a
                      href={buildMailtoHref()}
                      className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-semibold hover:bg-rose-100/60 dark:hover:bg-rose-900/40 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Email App to Send Directly</span>
                    </a>
                  )}
                </div>
              )}

              {/* Honeypot field hidden from assistive technologies for spam protection */}
              <input
                type="text"
                name="honey"
                value={formData.honey}
                onChange={handleChange}
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Name <span aria-hidden="true" className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#F6FAF7] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Email <span aria-hidden="true" className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    spellCheck={false}
                    autoCapitalize="none"
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#F6FAF7] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  enterKeyHint="next"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, internship, or feedback"
                  className="w-full px-4 py-3 rounded-xl bg-[#F6FAF7] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Message <span aria-hidden="true" className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  enterKeyHint="done"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F6FAF7] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332] resize-y"
                />
              </div>

              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider shadow-glow-primary flex items-center justify-center gap-2 disabled:opacity-50 transition-colors">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
        </div>
      </div>

      {/* Native modal popup confirming message delivery */}
      <dialog
        ref={successDialogRef}
        closedby="any"
        aria-labelledby="contact-success-title"
        onClose={handleSuccessClose}
        data-lenis-prevent
        className="w-[calc(100%-2rem)] max-w-md m-auto p-0 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-2xl text-slate-900 dark:text-slate-100"
      >
        <div className="p-6 sm:p-8 text-center space-y-5 relative">
          <button
            type="button"
            onClick={() => successDialogRef.current?.close()}
            aria-label="Close confirmation popup"
            className="absolute top-4 right-4 p-2 rounded-full bg-[#0B1913] text-[#D8F3DC] hover:text-white border border-[#2D6A4F]/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#74C69D] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 id="contact-success-title" className="text-2xl font-black font-display text-slate-900 dark:text-white">
              Message Sent Successfully!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Thank you{lastSenderName ? `, ${lastSenderName}` : ''}! Your message has been sent to Sai Saketh. I will reply within 12 hours.
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => successDialogRef.current?.close()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary"
          >
            Done
          </button>
        </div>
      </dialog>
    </section>
  );
}
