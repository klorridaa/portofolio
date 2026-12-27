export const DATA = {
  name: "Fachri Ahsani",
  initials: "FA",
  url: "https://klorridaa.cc.cd",
  location: "Banyumas, Indonesia",
  locationLink: "https://www.google.com/maps/place/banyumas",
  description:
    "Cyber Security Engineer — lulusan SMK Jurusan Teknik Komputer dan Jaringan dengan pengalaman di bidang IT Support, Networking, Cyber Security, serta Digital Media.",
  summary:
    "Saya adalah lulusan [SMK Muhammadiyah 1 Ajibarang](https://smkmuh1ajb.sch.id/) jurusan [Teknik Komputer dan Jaringan](https://smkmuh1ajb.sch.id/) yang memiliki pengalaman dalam troubleshooting komputer dan jaringan, desain visual, serta pengelolaan media digital. Saya memiliki minat besar dalam bidang teknologi, keamanan siber, dan pengembangan kreatif digital, serta mampu bekerja secara individu maupun dalam tim dengan kemampuan belajar yang cepat.",
  avatarUrl: "/fachri.webp",
  ogImage: "/og_image.png",

  certificates: [
    {
      title: "Juara 2 LKS Cyber Security Kabupaten Banyumas",
      issuer: "MKKS SMK Kabupaten Banyumas",
      date: "April 2026",
      description: "Meraih juara 2 pada kompetisi Cyber Security LKS Kabupaten Banyumas dengan kemampuan dalam penetration testing, analisis kerentanan sistem, dan pertahanan keamanan jaringan.",
      pdf: "https://drive.google.com/file/d/1ssgqXRA8_8l7IcWqrXj2_T0xrEJvs3AW/view",
      preview: "/certificate/lks-2-2026-preview.jpg",
    },
    {
      title: "Juara 3 LKS Cyber Security Kabupaten Banyumas",
      issuer: "MKKS SMK Kabupaten Banyumas",
      date: "Januari 2025",
      description: "Meraih juara 3 pada kompetisi Cyber Security LKS Kabupaten Banyumas dengan fokus pada dasar keamanan sistem, pertahanan jaringan, serta penanganan insiden keamanan.",
      pdf: "https://drive.google.com/file/d/1pzhMC7WWs87NakS4UOb8l3MJYYEBR8AV/view",
      preview: "/certificate/lks-3-2025-preview.jpg",
    },
    {
      title: "Finalis Cyber Ops Clash 2025",
      issuer: "META4SEC and RedLimit",
      date: "November 2025",
      description: "Berhasil menjadi finalis Cyber Ops Clash 2025 dengan fokus pada operasi keamanan siber ofensif dan defensif, deteksi ancaman, serta simulasi serangan dunia nyata.",
      pdf: "https://drive.google.com/file/d/1Wjh9Hy2na_aIVYgB25RJE4ad8JzYj3bi/view",
      preview: "/certificate/cyber-ops-clash-2025-preview.jpg",
    },
    {
      title: "Participant WRECK IT 2.0 2025",
      issuer: "Politeknik SSN",
      date: "Oktober 2025",
      description: "Berpartisipasi dalam kompetisi WRECK IT 2.0 yang berfokus pada tantangan keamanan siber praktis, eksploitasi sistem, dan teknik pertahanan keamanan.",
      pdf: "https://drive.google.com/file/d/15hSj_55h3FsGHahsoOjlkQp7E8qrJXYh/view",
      preview: "/certificate/wreck-it-2.0-2025-preview.jpg",
    },
  ],

  // Bidang skill. Bukti hanya merujuk ke proyek, tools, dan tulisan yang ada di situs.
  fields: [
    {
      code: "hardware",
      name: "Hardware & Troubleshooting",
      line: "Perakitan, perbaikan, dan troubleshooting komputer serta jaringan.",
      tools: ["Cisco", "MikroTik", "VMware", "VirtualBox", "Microsoft Office"],
      proof: [
        { label: "PKL — mengajar dan melatih siswa SMK serta pelanggan kursus", href: "#experience" },
        { label: "Helpdesk Support — troubleshooting jaringan di Telkom Akses", href: "#experience" },
      ],
    },
    {
      code: "networking",
      name: "Networking",
      line: "Konfigurasi router, switch, VLAN, dan layanan jaringan.",
      tools: ["Cisco", "MikroTik", "VoIP / IP Phone"],
      proof: [
        { label: "Writeup: Setting VoIP di Cisco Packet Tracer", href: "/blog/tutorial-setting-voip-cisco/" },
        { label: "LKS Cyber Security Kabupaten Banyumas — Juara 2 (2026) & Juara 3 (2025)", href: "#experience" },
      ],
    },
    {
      code: "security",
      name: "Cyber Security",
      line: "Keamanan sistem dan jaringan lewat kompetisi, latihan CTF, dan laboratorium pribadi.",
      tools: ["Linux", "VMware", "VirtualBox"],
      proof: [
        { label: "LKS Cyber Security Kabupaten Banyumas — Juara 2 (2026) & Juara 3 (2025)", href: "#experience" },
        { label: "Finalis Cyber Ops Clash 2025", href: "#experience" },
        { label: "Klorridaa CTF — lab latihan CTF pribadi", href: "https://hack.klorridaa.cc.cd" },
      ],
    },
    {
      code: "web",
      name: "Web Development",
      line: "Membangun situs dan aplikasi web yang ringan dan responsif.",
      tools: ["Astro", "Next.js", "React", "Node.js", "Python", "Git"],
      proof: [
        { label: "Walkie — panggilan suara WebRTC di browser", href: "/blog/dokumentasi-project-walkie/" },
        { label: "Klorridaa CTF — platform latihan CTF", href: "https://ctf.klorridaa.cc.cd" },
        { label: "Portofolio ini — situs statis Astro", href: "https://github.com/klorridaa/portofolio" },
      ],
    },
    {
      code: "media",
      name: "Desain & Media Digital",
      line: "Desain visual, branding, dan pengelolaan media digital.",
      tools: ["Canva", "Affinity", "Figma"],
      proof: [
        { label: "Dokumentasi kegiatan (kompetisi & PKL)", href: "#photos" },
      ],
    },
  ],

  projects: [
    {
      title: "Klorridaa CTF",
      kind: "Platform lab CTF",
      href: "https://ctf.klorridaa.cc.cd",
      links: [
        { label: "Buka platform", href: "https://ctf.klorridaa.cc.cd" },
        { label: "Halaman promosi", href: "https://hack.klorridaa.cc.cd" },
      ],
      summary: "Lab latihan Capture The Flag yang selalu aktif, berisi challenge web, forensics, network, kriptografi, dan reverse engineering.",
      fields: ["security", "web"],
      tools: ["CTFd", "MariaDB", "Docker", "Next.js", "Astro"],
      status: "Aktif",
    },
    {
      title: "Walkie",
      kind: "Aplikasi web",
      href: "https://klorridaa.github.io/walkie/",
      links: [
        { label: "Demo", href: "https://klorridaa.github.io/walkie/" },
        { label: "Repo GitHub", href: "https://github.com/klorridaa/walkie" },
        { label: "Writeup", href: "/blog/dokumentasi-project-walkie/" },
      ],
      summary: "Panggilan suara ala walkie-talkie untuk dua perangkat di browser. Cukup bagikan kode 4 karakter, tanpa daftar dan tanpa backend.",
      fields: ["web"],
      tools: ["Next.js", "React", "TypeScript", "WebRTC", "PeerJS", "Web Audio API"],
      status: "Demo publik",
    },
    {
      title: "Noteaa",
      kind: "Aplikasi web",
      href: "https://github.com/klorridaa/Noteaa",
      links: [{ label: "Repo GitHub", href: "https://github.com/klorridaa/Noteaa" }],
      summary: "Web app catatan dan tugas ala Notion dengan nuansa chat WhatsApp, dilengkapi parsing prompt cepat dan ringkasan AI.",
      fields: ["web"],
      tools: ["Next.js", "Tailwind CSS", "Clerk", "Firestore"],
      status: "Repo publik",
    },
    {
      title: "Portofolio ini",
      kind: "Situs statis",
      href: "https://github.com/klorridaa/portofolio",
      links: [{ label: "Repo GitHub", href: "https://github.com/klorridaa/portofolio" }],
      summary: "Halaman statis Astro tanpa framework UI, satu font grotesk, satu font monospace, dan JavaScript minim.",
      fields: ["web"],
      tools: ["Astro", "TypeScript", "MDX"],
      status: "Aktif",
    },
  ],

  work: [
    {
      company: "CV Karya Purabaya",
      href: "https://www.karyapurabaya.co.id/",
      badges: ["Full-time"],
      location: "Karanglo, Indonesia",
      title: "Glue Spreader",
      start: "19 Mei 2026",
      end: "22 Mei 2026",
      description:
        "Bertugas menerima dan menyusun kayu kering dengan kayu yang telah dilapisi lem sebagai bagian dari proses produksi plywood. Bekerja sama dalam tim untuk menjaga kelancaran alur produksi, memastikan susunan material rapi, serta membantu proses feeding menuju mesin glue spreader.",
    },
    {
      company: "Telkom Akses",
      href: "https://telkomakses.co.id",
      badges: [],
      location: "Purwokerto, Indonesia",
      title: "Helpdesk Support",
      start: "April 2026",
      end: "Mei 2026",
      description:
        "Bekerja sebagai helpdesk support di perusahaan telekomunikasi terbesar kedua di Indonesia. Bertanggung jawab untuk menangani masalah teknis pelanggan, termasuk troubleshooting jaringan, konfigurasi perangkat, dan eskalasi ke tim teknis jika diperlukan. Meningkatkan kepuasan pelanggan dengan menyelesaikan masalah secara efisien dan memberikan dukungan yang ramah.",
    },
    {
      company: "CV Saung Information Technology Bumiayu",
      href: "https://saungitbumiayu.site",
      badges: ["Internship"],
      location: "Bumiayu, Indonesia",
      title: "Internship Trainee",
      start: "April 2025",
      end: "Oktober 2025",
      description:
        "PKL (Praktik Kerja Lapangan) di CV. Saung Information Technology Bumiayu, sebuah perusahaan yang bergerak di bidang teknologi informasi. Selama PKL, saya mengajar dan memberikan pelatihan kepada siswa SMK dan pelanggan kursus tentang Teknik Komputer dan Jaringan.",
    },
  ],
  education: [
    {
      school: "Politeknik Negeri Cilacap",
      href: "https://pnc.ac.id",
      degree: "D4 Rekayasa Keamanan Siber",
      start: "2026",
      end: "Sekarang",
    },
    {
      school: "SMK Muhammadiyah 1 Ajibarang",
      href: "https://smkmuh1ajb.sch.id",
      degree: "Teknik Komputer dan Jaringan",
      start: "2023",
      end: "2026",
    },
  ],

  photos: [
    { src: "/photos/cyber3.jpg", alt: "Foto pengumuman juara kompetisi cyber security", width: 574, height: 702 },
    { src: "/photos/cyber2.jpg", alt: "Foto dengan lawan kompetisi cyber security", width: 720, height: 1280 },
    { src: "/photos/cyber1.jpg", alt: "Foto dengan lawan kompetisi cyber security", width: 720, height: 869 },
    { src: "/photos/pkl1.jpg", alt: "Foto PKL dengan pembimbing", width: 900, height: 1198 },
  ],

  contact: {
    email: "fachriahsani86@gmail.com",
    tel: "+62 895-3419-36712",
    social: {
      GitHub: "https://github.com/klorridaa",
      Instagram: "https://instagram.com/asamklorridaa",
      WhatsApp:
        "https://wa.me/62895341936712?text=Halo%2C%20saya%20melihat%20website%20portofolio%20Anda%20dan%20ingin%20berdiskusi.",
      Email: "mailto:fachriahsani86@gmail.com",
    },
  },
} as const;
