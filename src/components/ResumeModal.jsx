import React, { useEffect, useRef } from 'react';
import {
  X,
  Download,
  FileText,
  Mail,
  Phone,
  Github,
  Linkedin,
  Globe,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Trophy,
  Users,
  Cpu,
} from 'lucide-react';
import {
  internships,
  education,
  achievements,
} from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

const resumeProjects = [
  {
    title: 'CertiGuard — AI-Powered Certificate Verification',
    tech: 'Cybersecurity, Blockchain, Python, MongoDB',
    description:
      'Prevents certificate forgery by combining AI optical authenticity analysis with immutable blockchain cryptographic hashing to automatically verify documents and detect tampering.',
  },
  {
    title: 'Bus-Tracking System (NSRIT Bus Tracker)',
    tech: 'C++, ESP32, GPS, GSM, Flutter, Dart, React.js',
    description:
      'IoT hardware GPS tracking unit built with an ESP32, GPS module, and GSM connector, paired with the "NSRIT Bus Tracker" companion app developed in Android Studio using Flutter, Dart, and React.js.',
  },
  {
    title: 'JAVERS-AI — Autonomous System Handling Agent',
    tech: 'Python, Express.js, OpenAI API, Dart, React.js, OpenCV',
    description:
      'AI-driven autonomous assistant enabling voice-command device interaction and automated software operations with explicit user-permission controls.',
  },
];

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
              {profile.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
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

      {/* Scrollable Resume Content */}
      <div className="overflow-y-auto max-h-[calc(92vh-73px)] p-4 sm:p-7 bg-[#F6FAF7] dark:bg-[#07110C]">
        {profile.isCustomResume ? (
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#1B4332]/20 dark:border-[#2D6A4F]/60 bg-white dark:bg-[#0D1E16] shadow-card-soft">
              <iframe
                src={profile.resumeUrl}
                title={`${profile.name} Resume PDF`}
                className="w-full h-[70vh] min-h-[460px] bg-white"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-xs font-mono text-slate-600 dark:text-slate-300">
                File: {profile.resumeFileName}
              </p>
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
        ) : (
        <div className="max-w-3xl mx-auto rounded-2xl bg-white dark:bg-[#0D1E16] border border-[#1B4332]/15 dark:border-[#2D6A4F]/50 shadow-card-soft p-6 sm:p-8 space-y-6">
          {/* Resume Header */}
          <div className="text-center pb-5 border-b-2 border-[#1B4332] dark:border-[#40916C] space-y-2.5">
            <h3 className="text-2xl sm:text-3xl font-black font-display tracking-[0.18em] text-[#1B4332] dark:text-[#95D5B2] uppercase">
              {profile.name}
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-1 hover:text-[#1B4332] dark:hover:text-[#74C69D]">
                <Phone className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                <span>{profile.phone}</span>
              </a>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:text-[#1B4332] dark:hover:text-[#74C69D]">
                <Mail className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                <span>{profile.email}</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1B4332] dark:hover:text-[#74C69D]">
                <Linkedin className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                <span>LinkedIn</span>
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1B4332] dark:hover:text-[#74C69D]">
                <Github className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                <span>GitHub</span>
              </a>
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1B4332] dark:hover:text-[#74C69D]">
                <Globe className="w-3.5 h-3.5 text-[#2D6A4F] dark:text-[#74C69D]" />
                <span>mrsaisaketh.vercel.app</span>
              </a>
            </div>
          </div>

          {/* About Me */}
          <section className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1">
              About Me
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              B.Tech CSE student at NSRIT with strong skills in Python and Java, along with hands-on experience in full-stack web development, Generative AI, IoT systems, cloud computing, cybersecurity, and blockchain. Passionate about problem-solving and building efficient, scalable software solutions.
            </p>
          </section>

          {/* Internships */}
          <section className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" /> Internships
            </h4>
            <div className="space-y-3.5">
              {internships.map((exp) => (
                <div key={exp.company} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {exp.role} — <span className="text-[#2D6A4F] dark:text-[#74C69D]">{exp.company}</span>
                    </p>
                    <span className="text-[11px] font-mono font-semibold text-[#1B4332] dark:text-[#95D5B2]">
                      {exp.duration}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {exp.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5" /> Key Projects
            </h4>
            <div className="space-y-3">
              {resumeProjects.map((proj) => (
                <div key={proj.title} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {proj.title}
                    </p>
                    <span className="text-[11px] font-mono text-[#2D6A4F] dark:text-[#74C69D]">
                      {proj.tech}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-2.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> Education
            </h4>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{edu.degree}</span>
                    <span className="text-slate-600 dark:text-slate-300"> — {edu.institution}</span>
                  </div>
                  <span className="font-mono font-semibold text-[#1B4332] dark:text-[#95D5B2]">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> Technical Skills
            </h4>
            <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <p>
                <strong className="text-[#1B4332] dark:text-[#95D5B2]">Programming Languages:</strong>{' '}
                Python, Java, C++, Dart, HTML5, CSS3, JavaScript (ES6+), MySQL
              </p>
              <p>
                <strong className="text-[#1B4332] dark:text-[#95D5B2]">Frameworks &amp; Tools:</strong>{' '}
                React.js, Node.js, Express.js, Flutter, AngularJS, Replit, Android Studio, Git, Docker
              </p>
              <p>
                <strong className="text-[#1B4332] dark:text-[#95D5B2]">Technologies Known:</strong>{' '}
                Generative AI, OpenCV, Cybersecurity Analysis, Blockchain, IoT (ESP32)
              </p>
            </div>
          </section>

          {/* Achievements & Position of Responsibility */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
            <section className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" /> Achievements
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {achievements.slice(0, 2).map((a) => (
                  <li key={a.title}>{a.title} ({a.badge})</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332] dark:text-[#74C69D] border-b border-[#1B4332]/20 dark:border-[#2D6A4F]/50 pb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Position of Responsibility
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {achievements.slice(2).map((a) => (
                  <li key={a.title}>{a.title} ({a.badge})</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Bottom Download CTA */}
          <div className="pt-4 border-t border-[#1B4332]/15 dark:border-[#2D6A4F]/40 flex justify-end">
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
        )}
      </div>
    </dialog>
  );
}
