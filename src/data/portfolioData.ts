export type PageId = 'beranda' | 'tentang-saya' | 'portofolio' | 'kontak';

export type ProjectCategory = 'Semua' | 'UI/UX Design' | 'Mobile App' | 'Computer Vision';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  year: string;
  role: string;
  tools: string[];
  overview: string;
  challenge: string;
  solution: string;
  highlights: string[];
}

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  icon: 'design' | 'wireframe' | 'code' | 'image' | 'analytics' | 'neurology';
}

export const PROFILE_IMAGE = {
  src: '/assets/aistudio/Gemini_Generated_Image_rmzoqrrmzoqrrmzo_12bc0520.jpeg',
  alt: 'Foto profil Zilva Liskiyah',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Perancangan alur pengguna, hierarki informasi, dan sistem desain antarmuka modern.',
    icon: 'design',
  },
  {
    id: 'figma',
    title: 'Figma & Wireframing',
    description: 'Pembuatan wireframe struktural, komponen reusable, dan prototipe interaktif Hi-Fi.',
    icon: 'wireframe',
  },
  {
    id: 'frontend',
    title: 'Frontend Web',
    description: 'Implementasi antarmuka responsif berbasis HTML, CSS, Tailwind, dan JavaScript.',
    icon: 'code',
  },
  {
    id: 'dip',
    title: 'Digital Image Processing',
    description: 'Pra-pemrosesan, segmentasi objek, dan analisis citra RGB, Thermal, serta UV.',
    icon: 'image',
  },
  {
    id: 'matlab',
    title: 'MATLAB & Feature Extraction',
    description: 'Pipeline ekstraksi fitur warna, tekstur, dan morfologi untuk evaluasi kualitas.',
    icon: 'analytics',
  },
  {
    id: 'cnn',
    title: 'Convolutional Neural Networks (CNN)',
    description: 'Klasifikasi dan deteksi pola visual berbasis deep learning pada dataset citra.',
    icon: 'neurology',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sehatceria',
    title: 'Dashboard Antrean Poliklinik SehatCeria',
    category: 'UI/UX Design',
    shortDescription:
      'Perancangan antarmuka dashboard staf poliklinik untuk memantau dan mengelola antrean pasien secara efisien.',
    imageSrc: '/src/assets/images/project_sehatceria_1796915959273.jpg',
    imageAlt: 'Pratinjau Dashboard Antrean Poliklinik SehatCeria',
    year: '2026',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Design System', 'User Flow', 'Usability Testing'],
    overview:
      'SehatCeria adalah sistem manajemen antrean poliklinik yang dirancang khusus untuk membantu staf loket dan perawat memantau status kunjungan pasien secara real-time tanpa kebingungan.',
    challenge:
      'Staf poliklinik sering menghadapi penumpukan antrean pada jam sibuk karena informasi ruang periksa, estimasi waktu tunggu, dan status pemanggilan tersebar di beberapa layar terpisah.',
    solution:
      'Menyatukan metrik antrean aktif, daftar pasien per poli, serta kendali pemanggilan cepat ke dalam satu tata letak dashboard berhierarki jelas dengan kontras tinggi dan alur klik minimal.',
    highlights: [
      'Struktur tabel antrean dengan status visual yang mudah dipindai',
      'Panel ringkasan beban tiap poli untuk distribusi pasien lebih seimbang',
      'Komponen antarmuka modular yang siap diimplementasikan oleh tim frontend',
    ],
  },
  {
    id: 'burger-app',
    title: 'Aplikasi Pemesanan Burger Mobile',
    category: 'Mobile App',
    shortDescription:
      'Desain Hi-Fi aplikasi pemesanan makanan dengan katalog menu interaktif dan alur transaksi dalam mata uang Rupiah.',
    imageSrc: '/src/assets/images/project_burger_app_1796915959494.jpg',
    imageAlt: 'Pratinjau Aplikasi Pemesanan Burger Mobile',
    year: '2025',
    role: 'Product & Mobile UI Designer',
    tools: ['Figma', 'Interactive Prototyping', 'Mobile Design', 'Design Tokens'],
    overview:
      'Aplikasi mobile pemesanan makanan cepat saji yang menitikberatkan kecepatan pemilihan menu, kustomisasi topping, dan ringkasan pembayaran transparan dalam mata uang Rupiah.',
    challenge:
      'Pengguna sering membatalkan pesanan di tahap keranjang karena rincian biaya tambahan, ongkos kirim, dan opsi kustomisasi tidak terlihat sejak awal.',
    solution:
      'Merancang tiga layar inti—eksplorasi menu, detail burger dengan kontrol jumlah instan, serta layar checkout yang menampilkan rincian harga Rupiah secara ringkas.',
    highlights: [
      'Katalog menu visual dengan keterbacaan harga Rupiah yang langsung jelas',
      'Alur tambah ke keranjang dan checkout ringkas dalam 3 langkah utama',
      'Prototipe interaktif Hi-Fi dengan transisi layar yang konsisten',
    ],
  },
  {
    id: 'paprika-cv',
    title: 'Segmentasi & Analisis Citra Paprika',
    category: 'Computer Vision',
    shortDescription:
      'Pipeline ekstraksi fitur dan segmentasi citra RGB, Thermal, serta UV menggunakan MATLAB untuk pemantauan kualitas.',
    imageSrc: '/src/assets/images/project_paprika_cv_1796915958603.jpg',
    imageAlt: 'Pratinjau Segmentasi dan Analisis Citra Paprika',
    year: '2026',
    role: 'Computer Vision Researcher',
    tools: ['MATLAB', 'Image Processing Toolbox', 'Multispectral Imaging', 'CNN'],
    overview:
      'Proyek riset pengolahan citra digital untuk mengevaluasi kondisi kesegaran dan cacat permukaan buah paprika melalui kombinasi citra RGB, Thermal inframerah, dan fluoresensi UV.',
    challenge:
      'Kerusakan awal pada jaringan buah sering kali belum terlihat jelas pada spektrum RGB biasa sehingga diperlukan pemrosesan lintas-spektrum yang konsisten.',
    solution:
      'Membangun pipeline pra-pemrosesan, segmentasi biner objek terhadap latar belakang, serta ekstraksi fitur warna, tekstur, dan suhu permukaan sebagai masukan klasifikasi CNN.',
    highlights: [
      'Segmentasi objek presisi untuk memisahkan buah dan tangkai dari latar belakang',
      'Korelasi fitur termal dan intensitas fluoresensi UV pada 365 nm',
      'Ekstraksi fitur terstruktur untuk pelatihan dan evaluasi model klasifikasi',
    ],
  },
];

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang-saya', label: 'Tentang Saya' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'kontak', label: 'Kontak' },
];

export const CONTACT_INFO = {
  linkedinUrl: 'https://www.linkedin.com/in/zilvaliskiyah',
  linkedinLabel: 'www.linkedin.com/in/zilvaliskiyah',
  githubUrl: 'https://github.com/valiskiya',
  githubLabel: 'github.com/valiskiya',
  affiliation: 'Teknik Informatika - Universitas 17 Agustus 1945 Surabaya',
};
