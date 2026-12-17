import { AboutConfig, PortfolioData, ProfileConfig, ProjectItem } from "@/types/portfolio"

export const DEFAULT_PROFILE: ProfileConfig = {
  brandName: "coding with me",
  heroName: " MYuda Hasibuan",
  heroImage: "/images/og-images.jpg",
  heroImageAlt: "M Yuda Hasibuan",
  parallaxLine1: "Frontend Web Developer",
  parallaxLine2: "Freelance Web Developer",
  locationLine1: "Locate",
  locationLine2: "in Lhoksumawe",
  locationLine3: "Aceh, Indonesia",
}

export const DEFAULT_ABOUT: AboutConfig = {
  title: "About me",
  paragraphs: [
    "Hi everyone!👋🏼",
    "Saya M Yuda, saat ini tinggal di Lhoksumawe, Indonesia. Saya memiliki lebih dari 3 tahun pengalaman sebagai Frontend Developer yang serba bisa, mahir dalam membuat, mengembangkan, dan mengelola situs web yang kompleks, dengan spesialisasi dalam React.js dan Next",
    "Sebagai pengembang otodidak, saya terdorong oleh hasrat untuk menciptakan situs web yang menarik dan interaktif. Saya bukan hanya seorang pengkode tetapi juga seorang pemikir kreatif, pemecah masalah, dan pembelajar seumur hidup yang selalu bersemangat untuk menjelajahi teknologi baru,saya berasal dari universitas malikussaleh dan pada saat ini saya semester 7.",
  ],
  skillGroups: [
    {
      id: "web-dev-tools",
      title: "Web Devlop Tools",
      items: [
        "GROQ",
        "React Js, Vue Js, Three Js, Next js, Nuxt Js, Astro Js, Laravel",
        "Tailwind CSS, SASS.",
      ],
    },
    {
      id: "design-ui-tools",
      title: "Design & UI Tools",
      items: ["Canva", "Framer Motion", "Figma"],
    },
    {
      id: "cyber-security",
      title: "Cyber Security",
      items: [],
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      items: ["Keras", "TensorFlow", "PyTorch & Scikit-learn", "Python"],
    },
  ],
  githubUsername: "YudaHasibuan23",
}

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
    sortOrder: 3,
  },
]

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: DEFAULT_PROFILE,
  about: DEFAULT_ABOUT,
  projects: DEFAULT_PROJECTS,
  source: "fallback",
}

