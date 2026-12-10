import { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick: () => void;
}

export function ProjectDetailModal({ project, onClose, onContactClick }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/70 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-body text-label-sm font-semibold text-light-secondary whitespace-nowrap">
              {project.category}
            </span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap tabular-nums">
              {project.year}
            </span>
            <span aria-hidden="true" className="text-light-outline hidden sm:inline">
              ·
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant truncate hidden sm:inline">
              {project.role}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-10 h-10 rounded text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="aspect-video w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
          <SafeImage
            src={project.imageSrc}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-6 max-h-[60vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            <h2
              id="modal-project-title"
              className="font-headline text-headline-md sm:text-headline-lg text-light-primary text-balance"
            >
              {project.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-light-surface-container">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-body text-title-md text-light-primary">Tantangan</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {project.challenge}
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-body text-title-md text-light-primary">Pendekatan &amp; Solusi</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 border-t border-light-surface-container">
            <h3 className="font-body text-title-md text-light-primary">Poin Utama</h3>
            <ul className="flex flex-col gap-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-2 text-label-sm font-body text-light-on-surface-variant">
              <span className="font-semibold text-light-on-surface">Perangkat:</span>
              {project.tools.map((tool, index) => (
                <span key={tool} className="inline-flex items-center gap-2">
                  <span>{tool}</span>
                  {index < project.tools.length - 1 && <span aria-hidden="true">/</span>}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <span>Diskusikan Proyek</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
