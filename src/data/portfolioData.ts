export interface SkillItem {
  id: string;
  index: string;
  name: string;
  indonesianLabel: string;
  description: string;
  focusArea: string;
}

export interface WorkHighlight {
  label: string;
  detail: string;
}

export interface WorkItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  location: string;
  summary: string;
  imageUrl?: string;
  imageAlt: string;
  customVisual?: 'field-reporting';
  editorialNote: string;
  sampleTitle: string;
  sampleExcerpt: string[];
  highlights: WorkHighlight[];
}

export interface PersonalTrait {
  title: string;
  caption: string;
}

export const PROFILE = {
  fullName: 'Qisthina Jamalina Yahnah',
  shortMark: 'Qisthina J.Y.',
  program: 'Public Relations and Digital Communication',
  programId: 'Humas dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  city: 'Jakarta, Indonesia',
  email: 'qisthinajamalinayahnah@gmail.com',
  instagramHandle: '@qisthinajy',
  instagramUrl: 'https://instagram.com/qisthinajy',
  linkedinLabel: 'Qisthina Jamalina Yahnah',
  linkedinUrl: 'https://www.linkedin.com/in/qisthina-jamalina-yahnah',
  heroImage: '/src/assets/images/hero_qisthina_editorial_1796096452849.jpg',
};

export const TRAITS: PersonalTrait[] = [
  {
    title: 'Disiplin',
    caption: 'Tepat tenggat, rapi dalam riset, dan teliti memeriksa setiap detail fakta.',
  },
  {
    title: 'Ramah & Komunikatif',
    caption: 'Mudah mencairkan suasana wawancara agar narasumber nyaman bercerita.',
  },
  {
    title: 'Kreatif',
    caption: 'Mengemas isu serius menjadi naskah berita dan konten digital yang segar.',
  },
  {
    title: 'Humoris',
    caption: 'Menjaga ruang kerja tetap hangat tanpa mengurangi keseriusan kualitas karya.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'news-writing',
    index: '01',
    name: 'News Writing',
    indonesianLabel: 'Penulisan Berita',
    description:
      'Menyusun berita lugas berbasis fakta dengan struktur piramida terbalik, judul informatif, serta verifikasi kutipan yang akurat.',
    focusArea: 'Straight News · Press Release',
  },
  {
    id: 'article-writing',
    index: '02',
    name: 'Article Writing',
    indonesianLabel: 'Penulisan Artikel',
    description:
      'Menulis artikel feature, esai populer, dan ulasan tematik dengan alur cerita yang mengalir, hangat, dan mudah dipahami pembaca.',
    focusArea: 'Feature · Opini · Profil',
  },
  {
    id: 'journalism',
    index: '03',
    name: 'Journalism',
    indonesianLabel: 'Jurnalistik',
    description:
      'Mengasah kepekaan terhadap isu publik, teknik wawancara mendalam, riset latar belakang, serta kepatuhan pada etika pemberitaan.',
    focusArea: 'Riset · Wawancara · Etika Media',
  },
  {
    id: 'field-reporting',
    index: '04',
    name: 'Field Reporting',
    indonesianLabel: 'Peliputan Lapangan',
    description:
      'Terjun langsung meliput dinamika acara kampus dan diskusi publik, mencatat detail visual maupun pernyataan penting di tengah situasi nyata.',
    focusArea: 'Doorstop · Observasi · Catatan Lapangan',
  },
  {
    id: 'content-creation',
    index: '05',
    name: 'Content Creation',
    indonesianLabel: 'Kreasi Konten',
    description:
      'Merancang konsep visual, naskah singkat, dan penceritaan multimedia yang selaras dengan karakter audiens digital masa kini.',
    focusArea: 'Storytelling · Scriptwriting · Visual',
  },
  {
    id: 'digital-communication',
    index: '06',
    name: 'Digital Communication',
    indonesianLabel: 'Komunikasi Digital',
    description:
      'Mengelola pesan kehumasan dan narasi publik lintas kanal digital dengan pendekatan yang konsisten, interaktif, dan persuasif.',
    focusArea: 'Strategi Pesan · Media Sosial · PR',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'news-writing-portfolio',
    index: '01',
    title: 'News Writing Portfolio',
    category: 'Penulisan Berita & Tajuk Kampus',
    year: '2025 — 2026',
    location: 'Jakarta',
    summary:
      'Kumpulan naskah berita langsung (straight news), rilis pers kegiatan mahasiswa, dan artikel feature ringan yang menekankan kejelasan sudut pandang serta ketepatan data.',
    imageUrl: '/src/assets/images/work_news_writing_1796096453322.jpg',
    imageAlt: 'Meja kerja editorial dengan draf tulisan berita bertanda catatan tangan, pena perak, buku catatan, dan laptop',
    editorialNote:
      'Disusun dengan disiplin penyuntingan berlapis: mulai dari merangkum inti 5W+1H di paragraf pembuka hingga menjaga nada tulisan tetap netral namun tetap hidup.',
    sampleTitle: 'Kutipan Naskah: Literasi Media di Kalangan Mahasiswa Baru',
    sampleExcerpt: [
      'JAKARTA — Di tengah derasnya arus informasi media sosial yang bergerak dalam hitungan detik, kemampuan memilah fakta menjadi bekal utama mahasiswa sebelum membagikan ulang sebuah kabar.',
      'Melalui forum diskusi komunikasi publik yang digelar di lingkungan Universitas Negeri Jakarta, para peserta diajak membedah anatomi berita yang kredibel sekaligus mengenali pola disinformasi yang kerap tampil dengan kemasan meyakinkan.',
      'Pendekatan dialogis dengan contoh kasus keseharian membuat suasana diskusi berlangsung cair—sesekali diselingi tawa ketika peserta menyadari betapa seringnya judul bombastis memancing klik tanpa isi yang utuh.',
    ],
    highlights: [
      { label: 'Format Tulisan', detail: 'Straight News, Press Release, & Feature Kampus' },
      { label: 'Prinsip Utama', detail: 'Akurasi kutipan, struktur piramida terbalik, dan EYD rapi' },
      { label: 'Proses Kerja', detail: 'Riset topik, wawancara singkat, hingga swasunting naskah' },
    ],
  },
  {
    id: 'field-reporting-experience',
    index: '02',
    title: 'Field Reporting Experience',
    category: 'Peliputan Langsung & Wawancara',
    year: '2025 — 2026',
    location: 'Lingkungan UNJ & Sekitarnya',
    summary:
      'Dokumentasi pengalaman turun ke lapangan meliput seminar akademik, kegiatan kemahasiswaan, dan wawancara langsung dengan narasumber dari beragam latar belakang.',
    imageAlt: 'Ilustrasi editorial catatan peliputan lapangan Qisthina dengan jadwal wawancara dan gelombang suara rekaman',
    customVisual: 'field-reporting',
    editorialNote:
      'Di lapangan, rencana wawancara sering kali harus menyesuaikan keadaan. Sikap ramah, komunikasi yang luwes, dan sedikit selera humor membantu mencairkan kebekuan sebelum pertanyaan inti diajukan.',
    sampleTitle: 'Catatan Lapangan: Dari Panggung Seminar ke Sudut Koridor',
    sampleExcerpt: [
      'Peliputan tidak pernah hanya soal menyalakan perekam suara. Sepuluh menit sebelum acara dimulai biasanya menjadi waktu terbaik untuk mengamati suasana, menyapa panitia, dan memetakan narasumber kunci.',
      'Saat sesi doorstop berlangsung di koridor usai diskusi selesai, pertanyaan singkat yang jelas dan sikap mendengarkan yang tulus sering kali melahirkan kutipan paling jujur dari narasumber.',
      'Begitu wawancara rampung, seluruh rekaman langsung diberi penanda waktu agar proses transkripsi dan penulisan laporan berita bisa selesai tepat sebelum tenggat.',
    ],
    highlights: [
      { label: 'Aktivitas Lapangan', detail: 'Observasi acara, pencatatan cepat, dan wawancara doorstop' },
      { label: 'Pendekatan Narasumber', detail: 'Komunikasi hangat, sopan, dan daftar pertanyaan terstruktur' },
      { label: 'Keluaran Liputan', detail: 'Laporan peristiwa faktual lengkap dengan kutipan langsung' },
    ],
  },
  {
    id: 'digital-content-creation',
    index: '03',
    title: 'Digital Content Creation',
    category: 'Konten Digital & Strategi Humas',
    year: '2025 — 2026',
    location: 'Platform Digital',
    summary:
      'Pengembangan ide konten informatif, naskah visual media sosial, dan kampanye komunikasi digital yang menggabungkan riset audiens dengan gaya bahasa yang dekat dan kreatif.',
    imageUrl: '/src/assets/images/work_digital_content_1796096454004.jpg',
    imageAlt: 'Meja studio minimalis berisi ponsel di tripod, kalender konten tulisan tangan, lensa kamera, dan map bernuansa soft pink dan dusty pink',
    editorialNote:
      'Menjembatani kaidah jurnalistik dengan format digital singkat: pesan tetap akurat secara informasi, namun dikemas dengan ritme visual dan copywriting yang mengundang interaksi.',
    sampleTitle: 'Alur Produksi: Mengubah Informasi Panjang Menjadi Konten Ringkas',
    sampleExcerpt: [
      'Setiap konten dimulai dari satu pertanyaan sederhana: "Apa satu hal yang benar-benar perlu diingat pembaca setelah tiga detik pertama?" Dari situ, materi panjang disaring menjadi poin inti tanpa kehilangan konteksnya.',
      'Kalender konten mingguan disusun secara disiplin agar jadwal publikasi berjalan konsisten, sementara ruang eksplorasi kreatif tetap dibuka untuk merespons tren percakapan yang relevan.',
      'Sentuhan bahasa yang komunikatif dan sedikit jenaka digunakan secukupnya agar pesan kehumasan terasa seperti obrolan antarteman, bukan pengumuman kaku.',
    ],
    highlights: [
      { label: 'Ruang Lingkup', detail: 'Perencanaan kalender konten, copywriting, dan naskah reels' },
      { label: 'Gaya Komunikasi', detail: 'Informatif, hangat, visual-friendly, dan mudah diingat' },
      { label: 'Sinergi PR', detail: 'Menjaga citra pesan tetap konsisten di berbagai kanal digital' },
    ],
  },
];
