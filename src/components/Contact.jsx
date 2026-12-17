import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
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
    <section id="contact" className="py-24 relative z-10 bg-white dark:bg-[#0B1711]/40 border-t border-[#1B4332]/10 dark:border-[#2D6A4F]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1913] border border-[#2D6A4F]/60 text-xs font-mono text-[#B7E4C7] shadow-sm"><Mail className="w-3.5 h-3.5 text-[#74C69D]" /> GET IN TOUCH</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white tracking-tight">Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#40916C] dark:from-[#52B788] dark:to-[#95D5B2]">Extraordinary Together</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">Have a project in mind, internship offer, or technical query? Send a message directly.</motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl space-y-6 shadow-card-soft">
              <div><h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">Contact Info</h3><p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Reach out via email, phone, or LinkedIn.</p></div>
              <div className="space-y-4">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-4 p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F]/80 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 group transition-colors hover:border-[#2D6A4F]">
                  <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] shadow-sm"><Mail className="w-4 h-4" /></div>
                  <div><p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">Email</p><p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D]">{profile.email}</p></div>
                </a>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-4 p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F]/80 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 group transition-colors hover:border-[#2D6A4F]">
                  <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] shadow-sm"><Phone className="w-4 h-4" /></div>
                  <div><p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">Phone</p><p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#1B4332] dark:group-hover:text-[#74C69D]">{profile.phone}</p></div>
                </a>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F2F8F4] dark:bg-[#12291F]/80 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50">
                  <div className="w-10 h-10 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 flex items-center justify-center text-[#74C69D] shadow-sm"><MapPin className="w-4 h-4" /></div>
                  <div><p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">Location</p><p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{profile.location}</p></div>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0B1913] border border-[#2D6A4F]/60">
                <p className="text-xs text-[#D8F3DC] flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#74C69D] shrink-0" /> Response SLA: Within 12 hours.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form ref={formRef} onSubmit={handleSubmit} method="POST" aria-labelledby="contact-form-heading" className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0B1913]/90 border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 backdrop-blur-xl space-y-5 shadow-card-soft">
              <h3 id="contact-form-heading" className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">Send A Message</h3>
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
                    className="w-full px-4 py-3 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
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
                    className="w-full px-4 py-3 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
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
                  className="w-full px-4 py-3 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332]"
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
                  className="w-full px-4 py-3 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] focus:border-[#1B4332] resize-y"
                />
              </div>

              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-extrabold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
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
