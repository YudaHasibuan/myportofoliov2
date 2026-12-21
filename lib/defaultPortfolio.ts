import {
  AboutConfig,
  ExperienceItem,
  PortfolioData,
  ProfileConfig,
  ProjectItem,
  SeoConfig,
  SocialsConfig,
  WidgetsConfig,
} from "@/types/portfolio"

export const DEFAULT_PROFILE: ProfileConfig = {
  brandName: "M Yuda Hasibuan",
  heroName: " MYuda Hasibuan",
  heroImage: "/images/og-images.jpg",
  heroImageAlt: "M Yuda Hasibuan",
  parallaxLine1: "Frontend Web Developer",
  parallaxLine2: "Freelance Web Developer",
  locationLine1: "Locate",
  locationLine2: "in Lhoksumawe",
  locationLine3: "Aceh, Indonesia",
  cvUrl: "",
  cvLabel: "Download CV",
}

export const DEFAULT_ABOUT: AboutConfig = {
  title: "About me",
  paragraphs: [
    "Hi everyone! 👋",
    "Saya Muhammad Yuda Hasibuan, seorang Software & Frontend Web Developer dengan pengalaman lebih dari 3 tahun merancang dan membangun aplikasi web yang cepat, interaktif, dan skalabel menggunakan React.js, Next.js, TypeScript, serta ekosistem modern seperti Three.js dan Framer Motion.",
    "Sebagai mahasiswa Teknik Informatika di Universitas Malikussaleh dengan latar belakang otodidak yang kuat, saya juga mengembangkan solusi lintas platform mulai dari aplikasi desktop (Rust/Tauri & Java/Kotlin), integrasi AI/LLM dan Machine Learning, hingga eksplorasi keamanan siber — selalu berfokus pada arsitektur yang bersih, performa tinggi, dan pengalaman pengguna yang matang.",
  ],
  skillGroups: [
    {
      id: "web-dev-tools",
      title: "Web Development Tools",
      items: [
        "Next.js, React.js, TypeScript, Vue.js, Nuxt.js, Astro",
        "Three.js, Express.js, Laravel, PHP, Flask & REST API",
        "Tailwind CSS, SASS, Supabase, PostgreSQL & MySQL",
      ],
    },
    {
      id: "desktop-systems",
      title: "Desktop & Systems Engineering",
      items: [
        "Rust, Tauri 2, WebView2, SQLite & MCP Integration",
        "Java 25, Kotlin, Swing & FlatLaf, Apache Maven",
        "Chrome, Edge & Firefox Browser Extensions",
      ],
    },
    {
      id: "design-ui-tools",
      title: "Design & UI Tools",
      items: [
        "Figma, Canva & UI Prototyping",
        "Framer Motion, Spline 3D & Interactive Motion UI",
      ],
    },
    {
      id: "cyber-security",
      title: "Cyber Security",
      items: [
        "Penetration Testing, Web Scanning & Network Security",
        "Linux / Bash Shell, Python Automation & Digital Forensics",
        "Privacy Hardening, AES-256-GCM Encryption & Proxy Routing",
      ],
    },
    {
      id: "machine-learning",
      title: "AI & Machine Learning",
      items: [
        "Python, TensorFlow, Keras, PyTorch, Scikit-learn & Pandas",
        "Groq API (Llama 3.3), OpenAI & Multi-Agent AI Orchestration",
        "Computer Vision (CNN/VGG-16/YOLO), Data Mining & NLP",
      ],
    },
  ],
  githubUsername: "YudaHasibuan",
}

export const DEFAULT_SEO: SeoConfig = {
  siteTitle: "M Yuda Hasibuan | Frontend Web Developer",
  titleTemplate: "M Yuda Hasibuan | %s",
  description:
    "Frontend Web Developer dengan spesialisasi React, Next.js, Three.js, dan pengembangan web interaktif.",
  siteUrl: "https://m-yudahasibuan.vercel.app",
  ogImage: "/images/og-images.jpg",
  twitterHandle: "@yudahasibuan23",
  keywords: [
    "M Yuda Hasibuan",
    "Yuda Hasibuan",
    "Frontend Web Developer",
    "Next.js Developer",
    "React Developer",
    "Three.js Portfolio",
    "Indonesia Web Developer",
  ],
}

export const DEFAULT_SOCIALS: SocialsConfig = {
  githubUrl: "https://github.com/YudaHasibuan",
  linkedinUrl: "https://www.linkedin.com/in/yuda-hasibuan23/",
  instagramUrl: "https://instagram.com/yudahasibuan.23",
  tiktokUrl: "https://www.tiktok.com/@code_byte_.code",
  tiktokUniqueId: "code_byte_.code",
  spotifyUrl:
    "https://open.spotify.com/intl-id/artist/49mnfWG5sD1xlKusbZ2fez?si=O0sC0NdNQTqHS1iouU5PTA",
  email: "muhammad.210170104@mhs.unimal.ac.id",
  discordGuildId: "1172202073216000011",
}

export const DEFAULT_WIDGETS: WidgetsConfig = {
  showGithubGraph: true,
  showSpotify: true,
  showTiktok: true,
  showDiscord: true,
  showPreloader: true,
}

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "default-exp-1",
    category: "work",
    title: "Freelance Frontend Web Developer",
    organization: "Independent / Remote",
    period: "2023 - Sekarang",
    location: "Lhokseumawe, Aceh",
    description:
      "Merancang dan membangun website interaktif, landing page, serta aplikasi web modern berbasis React.js, Next.js, dan Three.js untuk berbagai kebutuhan klien.",
    highlights: [
      "Membangun UI responsif dengan Tailwind CSS & Framer Motion",
      "Integrasi API REST, Supabase, dan optimasi performa Web Vitals",
    ],
    sortOrder: 0,
  },
  {
    id: "default-exp-2",
    category: "education",
    title: "S1 Teknik Informatika",
    organization: "Universitas Malikussaleh",
    period: "2021 - Sekarang",
    location: "Aceh Utara, Indonesia",
    description:
      "Fokus pada pengembangan perangkat lunak web, machine learning (CNN / computer vision), dan keamanan jaringan.",
    highlights: [
      "Pengembangan model deteksi citra medis menggunakan Keras VGG-16",
      "Eksplorasi keamanan siber dan otomasi skrip Python",
    ],
    sortOrder: 1,
  },
]

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "default-project-1",
    slug: "project-1",
    title: "Summerize AI Artikel",
    description:
      "Aplikasi web untuk merangkum artikel dengan cepat, mudah dan juga langsung diterjemahkan dalam bahasa Indonesia, open source dan gratis. di dukung dengan teknologi OpenAI GPT-4.",
    image: "/images/project-1.png",
    tech: ["React", "TypeScript", "Next.js", "TailwindCSS"],
    linkProject: "https://github.com/YudaHasibuan23/AI-Sumz",
    repo: "https://github.com/YudaHasibuan23",
    category: "Web Dev",
    role: "Fullstack Frontend Developer",
    period: "2024",
    highlights: [
      "Ringkasan artikel otomatis berbasis URL menggunakan AI",
      "Dukungan terjemahan langsung ke Bahasa Indonesia",
      "Riwayat ringkasan tersimpan lokal untuk akses cepat",
    ],
    caseStudy:
      "Membaca artikel teknis panjang berbahasa asing sering memakan waktu. Summerize AI Artikel dibangun untuk mengekstrak poin inti artikel hanya dari URL lalu menerjemahkannya secara otomatis ke Bahasa Indonesia dengan antarmuka yang cepat dan ringan.",
    gallery: [],
    sortOrder: 0,
  },
  {
    id: "default-project-2",
    slug: "project-2",
    title: "Multi Tool Al-in-One Penetration",
    description:
      "Project ini merupakan multi tool hacking yang terdiri dari beberapa fungsional tools mulai dari DDOS, Snifter,Forensic, Reverse, Jammer, MIT, Web Scan dan lainnya yang saya gabung  menjadi satu kumpulan daftar menu tools serbaguna",
    image: "/images/project-2.png",
    tech: ["Python", "Shell"],
    linkProject: "https://github.com/YudaHasibuan23/Alat-penetrasi-multihacking",
    repo: "https://github.com/YudaHasibuan23",
    category: "Cyber Security",
    role: "Security Tool Developer",
    period: "2024",
    highlights: [
      "Menu CLI terpadu untuk modul pemindaian jaringan & web",
      "Otomasi instalasi dan eksekusi utilitas berbasis Python & Shell",
    ],
    caseStudy:
      "Dalam pengujian keamanan jaringan dan pembelajaran penetration testing, penggunaan banyak skrip terpisah sering tidak efisien. Tool ini menyatukan berbagai modul diagnostik dan pemindaian ke dalam satu antarmuka terminal terstruktur untuk tujuan edukasi dan audit sistem berizin.",
    gallery: [],
    sortOrder: 1,
  },
  {
    id: "default-project-3",
    slug: "project-3",
    title: "Deteksi Kanker Pada Otak Menggunakan Keras Vgg-16",
    description:
      "Deteksi ini melibatakan beberapa foto sampel yang menjadi objek dalam pengecheckan apakah ter-deteksi kanker otak atau tidak menggunakan keras cnn vgg-16 ",
    image: "/images/project-3.png",
    tech: ["Jupyter Notebook", "Javascript", "Python", "HTML", "CSS"],
    linkProject: "https://google.com",
    repo: "https://github.com/YudaHasibuan23",
    category: "AI / ML",
    role: "ML & Web Integrator",
    period: "2024",
    highlights: [
      "Transfer learning arsitektur CNN VGG-16 dengan Keras/TensorFlow",
      "Antarmuka web untuk unggah sampel citra MRI dan tampilkan hasil prediksi",
    ],
    caseStudy:
      "Proyek ini mengimplementasikan Convolutional Neural Network (CNN) dengan arsitektur VGG-16 untuk mengklasifikasikan citra MRI otak guna membantu identifikasi awal indikasi tumor/kanker otak.",
    gallery: [],
    sortOrder: 2,
  },
  {
    id: "default-project-4",
    slug: "project-4",
    title: "Who Am I",
    description:
      "Dalam definisi paling sederhana dan terpendek, Whoami adalah alat privasi/anonimitas yang ramah pengguna dengan kemudahan penggunaan dan antarmuka sederhana",
    image: "/images/project-4.png",
    tech: ["Python", "JavaScript", "Shell"],
    linkProject: "https://github.com/YudaHasibuan23/Custom-Privacy-Sofware",
    repo: "https://github.com/YudaHasibuan23",
    category: "Cyber Security",
    role: "Creator & Developer",
    period: "2023",
    highlights: [
      "Konfigurasi privasi jaringan cepat dari satu antarmuka sederhana",
      "Dirancang ringan untuk lingkungan Linux",
    ],
    caseStudy:
      "Who Am I dikembangkan untuk memudahkan pengguna mengelola lapisan privasi dan anonimitas di sistem operasi mereka melalui alur perintah yang ringkas dan mudah dipahami.",
    gallery: [],
    sortOrder: 3,
  },
]

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: DEFAULT_PROFILE,
  about: DEFAULT_ABOUT,
  seo: DEFAULT_SEO,
  socials: DEFAULT_SOCIALS,
  widgets: DEFAULT_WIDGETS,
  experiences: DEFAULT_EXPERIENCES,
  projects: DEFAULT_PROJECTS,
  source: "fallback",
}
