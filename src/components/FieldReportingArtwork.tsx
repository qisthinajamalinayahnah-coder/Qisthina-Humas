export function FieldReportingArtwork() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF5F8] via-[#FCEBF0] to-[#F7D7E1] p-6 select-none"
      aria-label="Ilustrasi editorial catatan peliputan lapangan"
    >
      {/* Subtle editorial grid background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="field-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#E6BCC9"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#field-grid)" />
      </svg>

      {/* Top row: Press Pass Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#E7C2CE] pb-3 text-[11px] font-medium tracking-wide text-[var(--color-dusty-rose)]">
        <span>CATATAN LIPUTAN · UNJ</span>
        <span className="tabular-nums">BEAT #04</span>
      </div>

      {/* Center: Reporter Notepad Sheet */}
      <div className="relative z-10 my-auto rounded-xl border border-[#EAC5D0] bg-white/95 p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between border-b border-[#F4DCE3] pb-2">
          <span className="font-display text-sm font-medium text-[var(--color-ink)]">
            Transkrip Wawancara Lapangan
          </span>
          <span className="text-[11px] font-medium tabular-nums text-[var(--color-dusty-rose)]">
            00:14:38
          </span>
        </div>

        {/* Minimalist Audio Waveform SVG */}
        <svg
          viewBox="0 0 280 42"
          className="mb-3 h-9 w-full"
          role="img"
          aria-hidden="true"
        >
          {[
            12, 22, 16, 30, 38, 24, 14, 28, 36, 20, 10, 26, 34, 40, 22, 16, 32,
            24, 14, 28, 36, 18, 12, 24, 30, 20, 14, 26, 18, 10,
          ].map((h, i) => (
            <rect
              key={i}
              x={i * 9.3 + 2}
              y={(42 - h) / 2}
              width="4.5"
              height={h}
              rx="2.25"
              fill={i < 18 ? '#8F3F57' : '#E6B9C6'}
            />
          ))}
        </svg>

        <div className="space-y-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
          <p className="truncate">
            <span className="font-semibold text-[var(--color-ink)]">Q:</span>{' '}
            Bagaimana respons mahasiswa terhadap ruang dialog publik ini?
          </p>
          <p className="truncate">
            <span className="font-semibold text-[var(--color-dusty-rose)]">
              Narasumber:
            </span>{' '}
            &ldquo;Antusiasmenya tinggi, pertanyaannya kritis namun tetap cair.&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom row: Checklist */}
      <div className="relative z-10 flex items-center justify-between pt-3 text-[11px] text-[var(--color-ink-muted)]">
        <span>5W+1H Terverifikasi</span>
        <span>Observasi · Kutipan · Fakta</span>
      </div>
    </div>
  );
}
