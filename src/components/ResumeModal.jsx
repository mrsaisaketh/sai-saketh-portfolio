import React, { useEffect, useRef } from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ResumeModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const { profile } = usePortfolio();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const previewUrl = profile.resumeUrl || '/Sai_Saketh_Resume.pdf';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="resume-modal-title"
      onClose={handleClose}
      data-lenis-prevent
      className="w-[calc(100%-1.5rem)] max-w-4xl max-h-[92vh] m-auto p-0 rounded-3xl bg-white dark:bg-[#0B1913] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 shadow-2xl text-slate-900 dark:text-slate-100 overflow-hidden"
    >
      {/* Top Action Bar */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-white/95 dark:bg-[#0B1913]/95 backdrop-blur-md border-b border-[#1B4332]/15 dark:border-[#2D6A4F]/40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0B1913] border border-[#2D6A4F]/60 text-[#74C69D] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 id="resume-modal-title" className="text-base sm:text-lg font-extrabold font-display text-slate-900 dark:text-white">
              {profile.name} — Resume
            </h2>
            <p className="text-[11px] font-mono text-[#2D6A4F] dark:text-[#74C69D]">
              {profile.resumeFileName || 'Sai_Saketh_Resume.pdf'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F2F8F4] dark:bg-[#12291F] border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 text-[#1B4332] dark:text-[#D8F3DC] font-semibold text-xs hover:border-[#2D6A4F] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF</span>
          </a>
          <a
            href={profile.resumeDownloadUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary transition-opacity"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close resume popup"
            className="p-2 rounded-xl bg-[#0B1913] text-[#D8F3DC] hover:text-white border border-[#2D6A4F]/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="p-3 sm:p-5 bg-[#F6FAF7] dark:bg-[#07110C] space-y-3">
        <div className="rounded-2xl overflow-hidden border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 bg-white shadow-card-soft">
          <iframe
            src={`${previewUrl}#view=FitH`}
            title={`${profile.name} Resume PDF`}
            className="w-full h-[72vh] min-h-[460px] bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1B4332] dark:text-[#74C69D] hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF in new tab</span>
          </a>
          <a
            href={profile.resumeDownloadUrl}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-glow-primary transition-opacity"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
