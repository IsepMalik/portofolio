/* =====================================================================
 * projects.js — Data Portofolio Portal GitHub Pages (Isep A. Malik)
 * ---------------------------------------------------------------------
 * Cara mengelola karya (tanpa perlu edit index.html):
 * 1. TAMBAH KARYA     : Copy salah satu blok { ... } di bawah, tempel
 *                       sebelum tanda ]; lalu ubah id, title, url, dll.
 * 2. SEMBUNYIKAN      : Ubah visible: true  -->  visible: false
 * 3. TAMPILKAN LAGI   : Ubah visible: false -->  visible: true
 * 4. SOROT UNGGULAN   : Ubah featured: true (menampilkan lencana "Unggulan")
 * ===================================================================== */

window.PORTFOLIO_PROFILE = {
  nama: "Isep A. Malik",
  peran: "Guru IPA & Informatika",
  motto: "Hidup untuk Belajar & Belajar untuk Hidup",
  github: "https://github.com/IsepMalik",
  email: "isepmalik@gmail.com"
};

window.PORTFOLIO_PROJECTS = [
  {
    id: "lab-vir-smp",
    title: "Lab Virtual IPA & Informatika SMP",
    url: "https://isepmalik.github.io/lab-vir-smp/",
    repo: "https://github.com/IsepMalik/lab-vir-smp",
    category: "Simulasi & Lab",
    icon: "🧪",
    desc: "Portal simulasi interaktif offline-first bergaya PhET untuk 33 bab IPA & Informatika Fase D, Lab Bonus, modul SDGs + STEAM, serta LKPD interaktif.",
    tags: ["IPA", "Informatika", "SDGs", "STEAM"],
    featured: true,
    visible: true
  },
  {
    id: "cpns-coach",
    title: "CPNS Coach — Tryout CAT Mandiri",
    url: "https://isepmalik.github.io/cpns-coach/",
    repo: "https://github.com/IsepMalik/cpns-coach",
    category: "Asesmen & Manajemen",
    icon: "🎯",
    desc: "Portal latihan dan paket Tryout CAT mandiri untuk persiapan seleksi CPNS (SKD TWK/TIU/TKP serta SKB Pedagogik & Profesional).",
    tags: ["CAT", "CPNS", "Tryout"],
    featured: false,
    visible: true
  },
  {
    id: "talenta-smpn3-bandung",
    title: "TALENTA CBT — SMPN 3 Bandung",
    url: "https://isepmalik.github.io/talenta-smpn3-bandung/",
    repo: "https://github.com/IsepMalik/talenta-smpn3-bandung",
    category: "Asesmen & Manajemen",
    icon: "📝",
    desc: "Portal ujian CBT terpadu untuk TO TKA, Penjaringan Talenta OSN, Survei Karakter, dan Sulingjar siswa SMPN 3 Kota Bandung.",
    tags: ["CBT", "TKA", "OSN"],
    featured: true,
    visible: true
  },
  {
    id: "robotika-smpn3-bandung",
    title: "Ekskul Robotika SMPN 3 Bandung",
    url: "https://isepmalik.github.io/robotika-smpn3-bandung/",
    repo: "https://github.com/IsepMalik/robotika-smpn3-bandung",
    category: "Robotika & IoT",
    icon: "🤖",
    desc: "Silabus, program latihan, dan LKPD HTML interaktif offline dari Scratch hingga Python dan Arduino untuk ekstrakurikuler Robotika.",
    tags: ["Robotika", "Arduino", "Python"],
    featured: true,
    visible: true
  },
  {
    id: "course-robotika-iot",
    title: "Course Robotika, IoT & Sistem Tertanam",
    url: "https://isepmalik.github.io/course-robotika-iot/",
    repo: "https://github.com/IsepMalik/course-robotika-iot",
    category: "Robotika & IoT",
    icon: "📡",
    desc: "Portal kursus daring berbasis simulasi interaktif untuk Scratch, C, C++, dan MicroPython lengkap dengan kuis dan piagam otomatis.",
    tags: ["IoT", "MicroPython", "Kursus"],
    featured: false,
    visible: true
  },
  {
    id: "kaulinan-jadul-mantul",
    title: "Kaulinan Jadul Mantul",
    url: "https://isepmalik.github.io/kaulinan-jadul-mantul/",
    repo: "https://github.com/IsepMalik/kaulinan-jadul-mantul",
    category: "Gim Edukasi",
    icon: "🎮",
    desc: "Koleksi gim dan simulasi edukasi berbasis permainan tradisional yang dioptimalkan untuk layar sentuh dan Papan Interaktif Digital (PID).",
    tags: ["Gim Edukasi", "PID", "Interaktif"],
    featured: false,
    visible: true
  },
  {
    id: "kaulinan-sunda-ipa-informatika",
    title: "Kaulinan Sunda — IPA & Informatika",
    url: "https://isepmalik.github.io/Kaulinan_Sunda_IPA_Informatika/",
    repo: "https://github.com/IsepMalik/Kaulinan_Sunda_IPA_Informatika",
    category: "Gim Edukasi",
    icon: "🪁",
    desc: "Media ajar digital interaktif berbasis kaulinan barudak Sunda Jawa Barat yang terhubung dengan konsep IPA dan Informatika SMP.",
    tags: ["Kaulinan", "Sunda", "IPA"],
    featured: false,
    visible: true
  },
  {
    id: "bahan-ajar-ipa-pjbl-kelas8",
    title: "Bahan Ajar IPA PjBL Kelas 8",
    url: "https://isepmalik.github.io/bahan-ajar-ipa-pjbl-kelas8/",
    repo: "https://github.com/IsepMalik/bahan-ajar-ipa-pjbl-kelas8",
    category: "Bahan Ajar",
    icon: "🔬",
    desc: "Portal bahan ajar IPA SMP Kelas 8 berbasis Project-Based Learning (PjBL) yang siap diakses siswa lewat ponsel maupun laptop.",
    tags: ["IPA", "Kelas 8", "PjBL"],
    featured: false,
    visible: true
  },
  {
    id: "mbs",
    title: "Portal Manajemen Berbasis Sekolah (MBS)",
    url: "https://isepmalik.github.io/mbs/",
    repo: "https://github.com/IsepMalik/mbs",
    category: "Asesmen & Manajemen",
    icon: "🏫",
    desc: "Ruang informasi dan instrumen tata kelola Manajemen Berbasis Sekolah, perencanaan berbasis data, serta pemantauan program sekolah.",
    tags: ["MBS", "Tata Kelola", "Sekolah"],
    featured: false,
    visible: false
  },
  {
    id: "bahan-ajar-informatika-pjbl-kelas9",
    title: "Bahan Ajar Informatika PjBL Kelas 9",
    url: "https://isepmalik.github.io/bahan-ajar-informatika-pjbl-kelas9/",
    repo: "https://github.com/IsepMalik/bahan-ajar-informatika-pjbl-kelas9",
    category: "Bahan Ajar",
    icon: "💻",
    desc: "Portal pembelajaran Informatika SMP Kelas 9 berbasis proyek (PjBL) untuk mengasah kolaborasi dan pemecahan masalah digital.",
    tags: ["Informatika", "Kelas 9", "PjBL"],
    featured: false,
    visible: true
  },
  {
    id: "bahan-ajar-informatika9",
    title: "Bahan Ajar Informatika Kelas 9",
    url: "https://isepmalik.github.io/bahan-ajar-informatika9/",
    repo: "https://github.com/IsepMalik/bahan-ajar-informatika9",
    category: "Bahan Ajar",
    icon: "🖥️",
    desc: "Kumpulan materi dan aktivitas belajar Informatika SMP Kelas 9 yang ringkas, terstruktur, dan mudah diakses secara daring.",
    tags: ["Informatika", "Kelas 9"],
    featured: false,
    visible: true
  },
  {
    id: "bahan-ajar-ipa8",
    title: "Bahan Ajar IPA Kelas 8",
    url: "https://isepmalik.github.io/bahan-ajar-ipa8/",
    repo: "https://github.com/IsepMalik/bahan-ajar-ipa8",
    category: "Bahan Ajar",
    icon: "🌱",
    desc: "Portal ringkasan materi, aktivitas eksplorasi, dan bahan belajar IPA SMP Kelas 8.",
    tags: ["IPA", "Kelas 8"],
    featured: false,
    visible: true
  }
];
