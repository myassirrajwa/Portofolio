/* ============================================================
   SEMUA ISI WEBSITE DIATUR DI SINI.
   Ganti teks di bawah, simpan, lalu refresh browser.
   Field yang dikosongin ("") otomatis nggak ditampilin.
   ============================================================ */
window.SITE = {
  name: "Muhammad Yassir Rajwa",
  nickname: "Rajwa",
  tagline: "Web Development | Mobile Apps | UI/UX",
  school: "SMK IT Assyifa Boarding School",
  major: "Software Engineering (RPL)",
  location: "Indonesia",
  bio: "Software Engineering student at SMK IT Assyifa Boarding School focused on building websites and mobile apps, from Laravel and React to Flutter, with a strong interest in UI/UX design.",
  focus: ["Web Applications", "Mobile Apps", "UI/UX Design"],

  // Logo di header + ikon tab browser. Kosongin ("") buat pakai huruf inisial.
  logo: "assets/logo.png",
  // Foto di kartu profil
  avatar: "assets/avatar.webp",
  // Foto background halaman (misal foto gedung sekolah: "assets/sekolah.jpg"). Boleh kosong.
  backdropImage: "",
  // Taruh file CV di folder assets, lalu isi misalnya "assets/cv.pdf"
  cv: "",

  // Kartu profil di halaman About
  profile: {
    label: "Web & Mobile Developer",
    sub: "Software Engineering Student · SMK IT Assyifa",
    stats: [
      { value: "6", label: "Projects on GitHub" },
      { value: "Top 15", label: "HORIZON 2026 Web Dev" }
    ],
    chips: ["Web App Development", "Mobile Apps", "UI/UX Prototyping"]
  },

  /* icon: web | mobile | code | design
     stats: fakta singkat di kartu (maks 3)
     detail: isi pop-up "Lihat Detail" (judul + teks), boleh kosong []
     image: screenshot, boleh link atau file lokal, boleh kosong */
  projects: [
    {
      title: "EksplorLab",
      icon: "web",
      category: "Web App",
      period: "2026",
      role: "Frontend Developer · Team Ejepmeleketek (2 people)",
      stats: [
        { value: "14", label: "Interactive simulations" },
        { value: "10", label: "Subject areas" },
        { value: "Top 15", label: "HORIZON 2026" }
      ],
      description:
        "A virtual laboratory for high school students: learn science, math, and social studies through hands-on simulations. Top 15 finalist at HORIZON 2026 Website Development.",
      detail: [
        { title: "Problem", text: "Many high school concepts are abstract and hard to picture, while lab facilities are limited and internet access is uneven." },
        { title: "Solution", text: "14 interactive simulations across 10 subject areas that are free, need no account, stay lightweight, work offline, and can be operated with a keyboard." }
      ],
      tags: ["React", "TypeScript", "Tailwind", "PWA"],
      image: "https://raw.githubusercontent.com/myassirrajwa/eksplorlab/main/docs/screenshots/beranda.jpg",
      links: [
        { label: "Live site", url: "https://eksplorlab.vercel.app" },
        { label: "GitHub repo", url: "https://github.com/myassirrajwa/eksplorlab" }
      ]
    },
    {
      title: "TiketinAja",
      icon: "web",
      category: "Web App",
      period: "",
      role: "Web Developer",
      stats: [
        { value: "Laravel", label: "Framework" },
        { value: "QR Code", label: "E-ticket" }
      ],
      description: "A web-based ticketing platform for local events: event management, QR Code e-tickets, and an admin panel.",
      detail: [
        { title: "Key features", text: "Event management, a QR Code e-ticket system, and an admin panel, wrapped in a clean, responsive interface." }
      ],
      tags: ["Laravel", "PHP", "QR Code"],
      image: "",
      links: [{ label: "GitHub repo", url: "https://github.com/myassirrajwa/tiketinajaLaravel" }]
    },
    {
      title: "Kasir Toko Bangunan",
      icon: "mobile",
      category: "Mobile App",
      period: "",
      role: "Mobile Developer",
      stats: [
        { value: "Flutter", label: "Framework" },
        { value: "Firebase", label: "Backend" }
      ],
      description: "A cashier app for building-supply stores: record transactions, manage categories and stock, view sales reports, and sign in as staff.",
      detail: [
        { title: "Key features", text: "Transaction recording, category management, purchase history, daily sales and expense reports, staff login, and stock notifications." }
      ],
      tags: ["Flutter", "Dart", "Firebase"],
      image: "",
      links: [{ label: "GitHub repo", url: "https://github.com/myassirrajwa/kasir_tokobangunan" }]
    },
    {
      title: "Sehatin",
      icon: "mobile",
      category: "Mobile App",
      period: "",
      role: "Mobile Developer",
      stats: [
        { value: "Flutter", label: "Framework" },
        { value: "Firebase", label: "Backend" }
      ],
      description: "A health-themed mobile app with a news page, charts, and account login.",
      detail: [],
      tags: ["Flutter", "Dart", "Firebase"],
      image: "",
      links: [{ label: "GitHub repo", url: "https://github.com/myassirrajwa/sehatin" }]
    },
    {
      title: "Fashion Store",
      icon: "mobile",
      category: "Mobile App",
      period: "",
      role: "Mobile Developer",
      stats: [
        { value: "Flutter", label: "Framework" },
        { value: "Firebase", label: "Auth" }
      ],
      description: "A mobile fashion e-commerce app with account login, designed to make shopping feel fast.",
      detail: [],
      tags: ["Flutter", "Dart", "Firebase"],
      image: "",
      links: [{ label: "GitHub repo", url: "https://github.com/myassirrajwa/Fashion-Apps" }]
    },
    {
      title: "Assyifa Vehicle",
      icon: "code",
      category: "Web App",
      period: "",
      role: "Web Developer",
      stats: [
        { value: "Laravel", label: "Framework" },
        { value: "Blade", label: "Template" }
      ],
      description: "A Laravel website with a landing page, login page, and dashboard.",
      detail: [],
      tags: ["Laravel", "PHP", "Blade"],
      image: "",
      links: [{ label: "GitHub repo", url: "https://github.com/myassirrajwa/Assyifavehicle" }]
    }
  ],

  /* main: true = dikasih highlight "paling sering dipakai" */
  skills: [
    {
      group: "Web Development",
      icon: "web",
      note: "From interface to backend.",
      items: [
        { name: "React", main: true },
        { name: "JavaScript", main: true },
        { name: "HTML/CSS", main: true },
        { name: "TypeScript" },
        { name: "Tailwind" },
        { name: "Laravel" },
        { name: "PHP" }
      ]
    },
    {
      group: "Mobile Development",
      icon: "mobile",
      note: "One codebase for Android and iOS.",
      items: [{ name: "Flutter" }, { name: "Dart" }, { name: "Firebase" }]
    },
    {
      group: "Design & Tools",
      icon: "design",
      note: "Design first, then code.",
      items: [{ name: "Figma" }, { name: "Git", main: true }, { name: "GitHub", main: true }, { name: "Vercel" }]
    }
  ],

  journey: [
    {
      title: "HORIZON 2026 Website Development",
      org: "Team Ejepmeleketek · Top 15 Finalist",
      date: "2026",
      text: "Built EksplorLab with my team, reached the top 15, and presented in the final round."
    },
    {
      title: "Moving into mobile and UI/UX",
      org: "SMK IT Assyifa Boarding School",
      date: "Grade 11",
      text: "Learned Flutter for mobile apps and earned 10 Figma certificates."
    },
    {
      title: "Starting with Laravel",
      org: "SMK IT Assyifa Boarding School",
      date: "Grade 10",
      text: "Learned to build websites: login systems, admin dashboards, and a ticketing platform."
    }
  ],
  quote: "The fastest way to learn is to build something people actually use.",

  /* type: github | linkedin | instagram | email */
  contactText: "Freelance projects, competition collabs, or just a chat about the web.",
  contacts: [
    { type: "github", title: "GitHub", sub: "@myassirrajwa", tag: "Code", action: "View Profile", url: "https://github.com/myassirrajwa" },
    { type: "instagram", title: "Instagram", sub: "@rjwaa._21", tag: "Active", action: "Follow & Message", url: "https://www.instagram.com/rjwaa._21/" },
    { type: "linkedin", title: "LinkedIn", sub: "Yassir Rajwa", tag: "Network", action: "Connect", url: "https://www.linkedin.com/in/yassir-rajwa-92b152351/" },
    { type: "email", title: "Email", sub: "", tag: "Inbox", action: "Send Email", url: "" } // url: "mailto:emaillo@gmail.com", sub: "emaillo@gmail.com"
  ]
};
