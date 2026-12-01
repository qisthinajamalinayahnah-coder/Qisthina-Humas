import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { FieldReportingArtwork } from './components/FieldReportingArtwork';
import { Header } from './components/Header';
import { WorkDetailModal } from './components/WorkDetailModal';
import {
  PROFILE,
  SKILLS,
  TRAITS,
  WORKS,
  type WorkItem,
} from './data/portfolioData';

type SkillFilter = 'all' | 'journalism' | 'digital';

const JOURNALISM_SKILL_IDS = new Set([
  'news-writing',
  'article-writing',
  'journalism',
  'field-reporting',
]);

export default function App() {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);
  const [failedWorkImages, setFailedWorkImages] = useState<Record<string, boolean>>({});

  // Contact quick-message form state
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Kolaborasi Penulisan & Liputan');
  const [messageText, setMessageText] = useState('');
  const [formFeedback, setFormFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const filteredSkills = SKILLS.filter((skill) => {
    if (skillFilter === 'all') return true;
    if (skillFilter === 'journalism') return JOURNALISM_SKILL_IDS.has(skill.id);
    return !JOURNALISM_SKILL_IDS.has(skill.id);
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedMessage = messageText.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormFeedback({
        type: 'error',
        text: 'Mohon isi nama dan pesan singkat terlebih dahulu sebelum mengirim.',
      });
      return;
    }

    const subject = encodeURIComponent(`[Portofolio] ${topic} — ${trimmedName}`);
    const body = encodeURIComponent(
      `Halo Qisthina,\n\nSaya ${trimmedName}.\n\n${trimmedMessage}\n\nSalam hangat,\n${trimmedName}`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormFeedback({
      type: 'success',
      text: 'Draf email telah disiapkan. Jika aplikasi email tidak terbuka otomatis, kamu bisa menyalin alamat email di sebelah kiri.',
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header />

      <main>
        {/* SECTION 1: PEMBUKA (HERO) */}
        <section
          id="pembuka"
          className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]"
        >
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Editorial Introduction */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[var(--color-dusty-rose)] sm:text-sm">
                    {PROFILE.program} ({PROFILE.programId}) · {PROFILE.university}
                  </p>

                  <h1 className="font-display text-balance mt-4 text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.08] font-medium tracking-tight text-[var(--color-ink)]">
                    {PROFILE.fullName}
                  </h1>

                  <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[var(--color-ink-muted)] sm:text-lg">
                    Halo! Saya mahasiswa{' '}
                    <span className="font-medium text-[var(--color-ink)]">
                      Public Relations and Digital Communication
                    </span>{' '}
                    di{' '}
                    <span className="font-medium text-[var(--color-ink)]">
                      Universitas Negeri Jakarta (UNJ)
                    </span>{' '}
                    yang jatuh hati pada dunia jurnalistik, media, penulisan,
                    dan peliputan berita. Bagi saya, cerita yang baik lahir dari
                    riset yang disiplin, obrolan yang ramah dengan narasumber,
                    dan kepekaan membaca detail kecil di lapangan.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <a
                      href="#karya"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--color-dusty-rose)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-dusty-rose-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                    >
                      Lihat Karya Pilihan
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#tentang"
                      className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-[var(--color-dusty-rose)] underline decoration-[var(--color-dusty-pink)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-dusty-rose-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dusty-rose)]"
                    >
                      Kenal Lebih Dekat
                    </a>
                  </div>
                </div>

                <div className="mt-10 border-t border-[var(--color-hairline)] pt-5 text-xs text-[var(--color-ink-muted)] sm:text-sm">
                  <span>Berbasis di {PROFILE.city}</span>
                  <span aria-hidden="true" className="mx-2 text-[var(--color-dusty-pink)]">
                    ·
                  </span>
                  <span>Fokus pada Jurnalistik, Penulisan &amp; Komunikasi Digital</span>
                </div>
              </div>

              {/* Right Column: Editorial Portrait Frame */}
              <div className="lg:col-span-5">
                <div className="h-full overflow-hidden rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-blush)] p-2.5">
                  <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#FCEBF0] to-[#F3CFD9]">
                    {!heroImageError ? (
                      <img
                        src={PROFILE.heroImage}
                        alt="Potret Qisthina Jamalina Yahnah mengenakan blazer dusty pink sambil memegang buku catatan pers di perpustakaan kampus"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImageError(true)}
                        className="h-full w-full object-cover object-top lg:h-full"
                      />
                    ) : (
                      <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
                        <span className="font-display text-3xl font-medium text-[var(--color-dusty-rose)]">
                          QJY
                        </span>
                        <span className="mt-2 text-xs text-[var(--color-ink-muted)]">
                          Qisthina Jamalina Yahnah · UNJ
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width Character Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--color-hairline)] rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {TRAITS.map((trait) => (
                <div key={trait.title} className="p-5 sm:p-6">
                  <h2 className="font-display text-base font-medium text-[var(--color-ink)]">
                    {trait.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                    {trait.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MARQUEE EDITORIAL DIVIDER */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[var(--color-hairline)] bg-[var(--color-blush)]/65 py-3"
        >
          <div className="animate-marquee text-xs font-medium tracking-wide text-[var(--color-dusty-rose)]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-6 pr-6 whitespace-nowrap">
                <span>jurnalistik &amp; peliputan berita</span>
                <span>·</span>
                <span>penulisan artikel &amp; feature</span>
                <span>·</span>
                <span>humas dan komunikasi digital</span>
                <span>·</span>
                <span>universitas negeri jakarta</span>
                <span>·</span>
                <span>disiplin, ramah, kreatif &amp; humoris</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: TENTANG SAYA */}
        <section
          id="tentang"
          className="border-b border-[var(--color-hairline)] bg-[var(--color-surface)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wide text-[var(--color-dusty-rose)]">
                  01. Tentang Saya
                </p>
                <h2 className="font-display text-balance mt-2.5 text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl">
                  Belajar Merangkai Fakta, Suara Publik, dan Cerita yang Hangat
                </h2>
              </div>

              <div className="space-y-5 text-base leading-[1.75] text-[var(--color-ink-muted)] lg:col-span-8">
                <p>
                  Ketertarikan saya pada dunia jurnalistik berawal dari kebiasaan
                  sederhana: senang memperhatikan cara sebuah kabar ditulis dan
                  bagaimana satu peristiwa bisa diceritakan dari berbagai sudut
                  pandang. Memasuki program studi{' '}
                  <span className="font-medium text-[var(--color-ink)]">
                    Public Relations and Digital Communication (Humas dan
                    Komunikasi Digital) di Universitas Negeri Jakarta
                  </span>{' '}
                  memberi saya ruang untuk menyatukan kecintaan pada penulisan
                  berita dengan strategi komunikasi di era digital.
                </p>

                <p>
                  Selama masa perkuliahan, proses pengembangan diri saya jalani
                  secara bertahap dan konsisten—mulai dari berlatih menyusun{' '}
                  <em>straight news</em> yang padat dan akurat, mengasah kepekaan
                  wawancara saat turun meliput acara kampus, hingga menerjemahkan
                  informasi yang kompleks menjadi konten digital yang ringan
                  diikuti pembaca muda.
                </p>

                <p>
                  Dalam setiap proses tersebut, saya berusaha menjaga keseimbangan
                  antara kerja yang <span className="font-medium text-[var(--color-ink)]">disiplin</span>{' '}
                  terhadap tenggat dan verifikasi data, pembawaan yang{' '}
                  <span className="font-medium text-[var(--color-ink)]">ramah dan komunikatif</span>{' '}
                  saat berhadapan dengan narasumber maupun rekan tim, pendekatan{' '}
                  <span className="font-medium text-[var(--color-ink)]">kreatif</span>{' '}
                  dalam mengolah gagasan, serta selera{' '}
                  <span className="font-medium text-[var(--color-ink)]">humoris</span>{' '}
                  agar proses liputan maupun diskusi selalu terasa akrab dan
                  menyenangkan.
                </p>

                <div className="grid grid-cols-1 gap-6 border-t border-[var(--color-hairline)] pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-dusty-rose)]">
                      Pendidikan
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      Universitas Negeri Jakarta
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      Humas dan Komunikasi Digital
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-dusty-rose)]">
                      Minat Utama
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      Jurnalistik &amp; Media
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      Penulisan &amp; Peliputan Berita
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-dusty-rose)]">
                      Karakter Kerja
                    </p>
                    <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      Disiplin, Kreatif, Humoris
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      Ramah &amp; Komunikatif di Tim
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: KEAHLIAN */}
        <section
          id="keahlian"
          className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-hairline)] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[var(--color-dusty-rose)]">
                  02. Keahlian
                </p>
                <h2 className="font-display text-balance mt-2 text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl">
                  Kompetensi Jurnalistik dan Komunikasi Digital
                </h2>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="group"
                aria-label="Filter kategori keahlian"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-blush)]/70 p-1"
              >
                <button
                  type="button"
                  onClick={() => setSkillFilter('all')}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    skillFilter === 'all'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Semua (6)
                </button>
                <button
                  type="button"
                  onClick={() => setSkillFilter('journalism')}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    skillFilter === 'journalism'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Jurnalistik
                </button>
                <button
                  type="button"
                  onClick={() => setSkillFilter('digital')}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    skillFilter === 'digital'
                      ? 'bg-white text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  Komunikasi Digital
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 transition-colors duration-150 hover:border-[var(--color-dusty-pink)]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--color-dusty-rose)]">
                      <span className="font-semibold tabular-nums">{skill.index}.</span>
                      <span>{skill.indonesianLabel}</span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-[var(--color-ink)]">
                      {skill.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {skill.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[var(--color-hairline)] pt-4 text-xs font-medium text-[var(--color-dusty-rose)]">
                    {skill.focusArea}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: KARYA */}
        <section
          id="karya"
          className="border-b border-[var(--color-hairline)] bg-[var(--color-surface)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[var(--color-dusty-rose)]">
                03. Karya &amp; Pengalaman
              </p>
              <h2 className="font-display text-balance mt-2 text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl">
                Portofolio Penulisan, Peliputan, dan Konten Digital
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                Pilih salah satu karya di bawah ini untuk membaca catatan proses,
                cuplikan naskah, serta pengalaman di baliknya.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
              {WORKS.map((work) => {
                const isImageFailed = failedWorkImages[work.id];

                return (
                  <article
                    key={work.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-canvas)] transition-colors duration-200 hover:border-[var(--color-dusty-pink)]"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedWork(work)}
                        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-dusty-rose)]"
                        aria-label={`Buka detail karya ${work.title}`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--color-hairline)] bg-[var(--color-blush)]">
                          {work.customVisual === 'field-reporting' ? (
                            <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                              <FieldReportingArtwork />
                            </div>
                          ) : work.imageUrl && !isImageFailed ? (
                            <img
                              src={work.imageUrl}
                              alt={work.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedWorkImages((prev) => ({
                                  ...prev,
                                  [work.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FCEBF0] to-[#F3CFD9] p-6 text-center">
                              <span className="font-display text-lg font-medium text-[var(--color-dusty-rose)]">
                                {work.title}
                              </span>
                            </div>
                          )}
                        </div>
                      </button>

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-dusty-rose)]">
                          <span className="tabular-nums">{work.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{work.category}</span>
                        </div>

                        <h3 className="font-display mt-2.5 text-xl font-medium tracking-tight text-[var(--color-ink)]">
                          {work.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {work.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedWork(work)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[var(--color-dusty-rose)] transition-colors hover:text-[var(--color-dusty-rose-dark)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dusty-rose)]"
                      >
                        Baca Detail Karya
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: KONTAK */}
        <section
          id="kontak"
          className="bg-[var(--color-blush)]/55 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Direct Channels */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[var(--color-dusty-rose)]">
                    04. Kontak
                  </p>
                  <h2 className="font-display text-balance mt-2.5 text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl">
                    Mari Terhubung untuk Liputan, Penulisan, atau Obrolan Media
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                    Terbuka untuk kesempatan magang jurnalistik, kolaborasi
                    penulisan artikel, peliputan acara, maupun diskusi seputar
                    komunikasi digital. Jangan sungkan menyapa!
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  {/* Email Row */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-dusty-rose)]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[var(--color-dusty-rose)]">
                          Email
                        </span>
                        <span className="block truncate text-sm font-medium text-[var(--color-ink)]">
                          {PROFILE.email}
                        </span>
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Salin alamat email"
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] whitespace-nowrap transition-colors hover:bg-[var(--color-blush)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--color-dusty-rose)]" aria-hidden="true" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[var(--color-dusty-rose)]" aria-hidden="true" />
                          Salin
                        </>
                      )}
                    </button>
                  </div>

                  {/* Instagram Row */}
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-dusty-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-dusty-rose)]">
                        <Instagram className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[var(--color-dusty-rose)]">
                          Instagram
                        </span>
                        <span className="block truncate text-sm font-medium text-[var(--color-ink)]">
                          {PROFILE.instagramHandle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-dusty-rose)]" aria-hidden="true" />
                  </a>

                  {/* LinkedIn Row */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-dusty-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-blush)] text-[var(--color-dusty-rose)]">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-[var(--color-dusty-rose)]">
                          LinkedIn
                        </span>
                        <span className="block truncate text-sm font-medium text-[var(--color-ink)]">
                          {PROFILE.linkedinLabel}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-dusty-rose)]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Message Composer */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 sm:p-8"
                >
                  <h3 className="font-display text-xl font-medium text-[var(--color-ink)]">
                    Kirim Pesan Singkat
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)] sm:text-sm">
                    Isi formulir di bawah ini untuk langsung menyiapkan draf email
                    ke {PROFILE.email}.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sender-name"
                        className="block text-xs font-semibold text-[var(--color-ink)]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formFeedback) setFormFeedback(null);
                        }}
                        placeholder="Misalnya: Nadira Putri"
                        className="mt-1.5 w-full rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-dusty-rose)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message-topic"
                        className="block text-xs font-semibold text-[var(--color-ink)]"
                      >
                        Topik Pesan
                      </label>
                      <select
                        id="message-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-dusty-rose)] focus:outline-none"
                      >
                        <option value="Kolaborasi Penulisan & Liputan">
                          Kolaborasi Penulisan &amp; Liputan
                        </option>
                        <option value="Kesempatan Magang Media / PR">
                          Kesempatan Magang Media / PR
                        </option>
                        <option value="Proyek Konten Digital">
                          Proyek Konten Digital
                        </option>
                        <option value="Sapa & Diskusi Santai">
                          Sapa &amp; Diskusi Santai
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message-body"
                      className="block text-xs font-semibold text-[var(--color-ink)]"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="message-body"
                      rows={4}
                      value={messageText}
                      onChange={(e) => {
                        setMessageText(e.target.value);
                        if (formFeedback) setFormFeedback(null);
                      }}
                      placeholder="Ceritakan singkat kebutuhan liputan, artikel, atau kolaborasi yang ingin didiskusikan..."
                      className="mt-1.5 w-full resize-y rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-dusty-rose)] focus:outline-none"
                    />
                  </div>

                  {formFeedback && (
                    <div
                      role="status"
                      className={`mt-4 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                        formFeedback.type === 'error'
                          ? 'border-[#E6B8C5] bg-[#FDF1F4] text-[#7A283F]'
                          : 'border-[#DFC5CD] bg-[var(--color-blush)] text-[var(--color-ink)]'
                      }`}
                    >
                      {formFeedback.text}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      Respons ramah &amp; komunikatif dalam 1×24 jam.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--color-dusty-rose)] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-dusty-rose-dark)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dusty-rose)]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Siapkan Pesan Email
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-surface)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:px-8">
          <p>
            &copy; 2026 {PROFILE.fullName} · {PROFILE.programId}, {PROFILE.university}
          </p>
          <a
            href="#pembuka"
            className="font-medium text-[var(--color-dusty-rose)] transition-colors hover:text-[var(--color-dusty-rose-dark)] whitespace-nowrap"
          >
            Kembali ke atas
          </a>
        </div>
      </footer>

      <WorkDetailModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </div>
  );
}
