import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { WorkItem } from '../data/portfolioData';
import { FieldReportingArtwork } from './FieldReportingArtwork';

interface WorkDetailModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkDetailModal({ work, onClose }: WorkDetailModalProps) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink)]/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface)] shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top visual */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-hairline)] bg-[var(--color-blush)]">
          {work.customVisual === 'field-reporting' ? (
            <FieldReportingArtwork />
          ) : work.imageUrl ? (
            <img
              src={work.imageUrl}
              alt={work.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail karya"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-hairline)] bg-white/95 text-[var(--color-ink)] shadow-sm transition-colors hover:bg-[var(--color-blush)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--color-dusty-rose)]">
              <span className="tabular-nums">Karya {work.index}</span>
              <span aria-hidden="true">·</span>
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{work.year}</span>
              <span aria-hidden="true">·</span>
              <span>{work.location}</span>
            </div>

            <h3
              id="work-modal-title"
              className="font-display mt-2 text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl"
            >
              {work.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              {work.editorialNote}
            </p>
          </div>

          {/* Sample Excerpt */}
          <div className="rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-wide text-[var(--color-dusty-rose)]">
              {work.sampleTitle}
            </p>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--color-ink)]">
              {work.sampleExcerpt.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 gap-4 border-t border-[var(--color-hairline)] pt-5 sm:grid-cols-3">
            {work.highlights.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-semibold text-[var(--color-dusty-rose)]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end border-t border-[var(--color-hairline)] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[var(--color-dusty-rose)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-dusty-rose-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
