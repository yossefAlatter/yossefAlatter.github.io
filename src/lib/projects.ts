export type Localized = { ar: string; en: string };

export type Project = {
  slug: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  highlights: { ar: string[]; en: string[] };
  stack: string[];
  tags: Localized[];
  category: "work" | "product" | "personal";
  href?: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ai-content-automation",
    title: { ar: "منصة أتمتة المحتوى بالذكاء الاصطناعي", en: "AI Content Automation Platform" },
    summary: {
      ar: "منصة SaaS لأتمتة المحتوى مدعومة بالذكاء الاصطناعي مع وكيل دردشة، منشئ سير عمل مرئي، ومعالجة مهام في الخلفية.",
      en: "AI-powered SaaS platform for content automation with a chatbot agent, visual workflow builder, and background job processing.",
    },
    description: {
      ar: "منصة أتمتة محتوى متكاملة مبنية على Next.js. تتضمن وكيلاً ذكياً للدردشة يعتمد على أدوات LLM function-calling، ومنشئ سير عمل مرئي، ومعالجة مهام خلفية، ودعمًا لعدة قواعد بيانات وخدمات سحابية.",
      en: "A full content automation platform built on Next.js. It includes an AI chatbot agent powered by LLM function-calling tools, a visual workflow builder, background job processing, and support for multiple databases and cloud services.",
    },
    highlights: {
      ar: [
        "وكيل دردشة ذكي مع أدوات استدعاء دوال LLM",
        "منشئ سير عمل مرئي بالعُقد والروابط",
        "معالجة مهام خلفية باستخدام طوابير العمل",
        "تكاملات مع التخزين السحابي وقواعد بيانات متعددة",
      ],
      en: [
        "AI chatbot agent with LLM function-calling tools",
        "Visual node-based workflow builder",
        "Background job processing with worker queues",
        "Integrations with cloud storage and multiple databases",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "BullMQ", "Redis", "MongoDB"],
    tags: [
      { ar: "ذكاء اصطناعي", en: "AI/LLM" },
      { ar: "SaaS", en: "SaaS" },
      { ar: "لحظي", en: "Real-time" },
    ],
    category: "work",
    featured: true,
  },
  {
    slug: "service-provider-ai-gateway",
    title: { ar: "بوابة خدمات الذكاء الاصطناعي", en: "Service Provider AI Gateway" },
    summary: {
      ar: "بوابة API وسيطة لخدمات الذكاء الاصطناعي مع محول مدخلات مخصص وتحليل فيديو عبر ffmpeg.",
      en: "API proxy gateway for AI services with a custom input-converter architecture and video analysis via ffmpeg.",
    },
    description: {
      ar: "بوابة وسيطة تربط التطبيقات بخدمات الذكاء الاصطناعي. تعتمد بنية محولات مدخلات مرنة تتيح تحويل الفيديو إلى إطارات لتحليله بالرؤية الحاسوبية، مع دعم OAuth وإدارة الطلبات.",
      en: "A gateway that connects applications to AI services. It uses a flexible input-converter architecture that can extract video frames for vision analysis via ffmpeg, with OAuth support and request management.",
    },
    highlights: {
      ar: [
        "بنية محولات مدخلات قابلة للتوسعة",
        "تحليل الفيديو عبر استخراج الإطارات بـ ffmpeg",
        "تكامل OAuth وإدارة آمنة للطلبات",
        "واجهة مبنية بـ Next.js وReact Query",
      ],
      en: [
        "Extensible input-converter architecture",
        "Video-to-frame analysis with ffmpeg",
        "OAuth integration and secure request handling",
        "UI built with Next.js and React Query",
      ],
    },
    stack: ["Next.js", "TypeScript", "React Query", "Zod", "Tailwind CSS"],
    tags: [
      { ar: "APIs", en: "API" },
      { ar: "ذكاء اصطناعي", en: "AI" },
      { ar: "OAuth", en: "OAuth" },
    ],
    category: "work",
    featured: true,
  },
  {
    slug: "movy-telehealth",
    title: { ar: "منصة موفي للرعاية الصحية عن بُعد", en: "Movy Telehealth Platform" },
    summary: {
      ar: "تطبيق ويب للرعاية الصحية الرقمية بواجهة متجاوبة مبني على Next.js App Router ومُهيأ للنشر داخل Docker.",
      en: "Responsive digital healthcare web app built on Next.js App Router, statically optimized and containerized with Docker.",
    },
    description: {
      ar: "منصة صحية رقمية مبنية بـ Next.js وReact مع تركيز على الأداء وتجربة المستخدم. تم تحسينها للبناء الثابت وتغليفها باستخدام Docker متعدد المراحل لتسهيل النشر.",
      en: "A digital healthcare platform built with Next.js and React with a focus on performance and user experience. It is statically optimized and packaged with multi-stage Docker builds for reliable deployment.",
    },
    highlights: {
      ar: [
        "واجهة متجاوبة مبنية بـ Next.js App Router",
        "تحسين للبناء الثابت والأداء",
        "تغليف ونشر باستخدام Docker متعدد المراحل",
        "كود TypeScript نظيف وقابل للصيانة",
      ],
      en: [
        "Responsive UI on Next.js App Router",
        "Static optimization and performance focus",
        "Containerized with multi-stage Docker builds",
        "Clean, maintainable TypeScript codebase",
      ],
    },
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Docker"],
    tags: [
      { ar: "رعاية صحية", en: "Healthcare" },
      { ar: "Docker", en: "Docker" },
    ],
    category: "work",
    featured: true,
  },
  {
    slug: "dawa-pharmacy",
    title: { ar: "دواء — متجر صيدلية إلكتروني", en: "Dawa Pharmacy E-commerce" },
    summary: {
      ar: "متجر إلكتروني متكامل للصيدلية ومنتجات العناية بالبشرة مع إدارة منتجات ولوحة تحكم وتحديثات لحظية.",
      en: "Full e-commerce website for a pharmacy and skincare products with admin features and real-time updates.",
    },
    description: {
      ar: "منصة تجارة إلكترونية مبنية بـ Next.js لبيع منتجات صيدلية ومنتجات عناية. تتضمن مصادقة، إدارة صلاحيات، تكامل قاعدة بيانات، تحديثات لحظية، وتجربة شراء متجاوبة.",
      en: "A Next.js e-commerce platform for pharmacy and skincare products. It includes authentication, role-based access, database integration, real-time updates, and a responsive shopping experience.",
    },
    highlights: {
      ar: [
        "كتالوج منتجات وتجربة شراء متجاوبة",
        "مصادقة وصلاحيات باستخدام CASL",
        "قاعدة بيانات Prisma وتحديثات Socket.IO",
        "تكامل ذكاء اصطناعي ومعالجة صور",
      ],
      en: [
        "Product catalog and responsive shopping flow",
        "Authentication and permissions with CASL",
        "Prisma database and Socket.IO real-time updates",
        "AI integration and image processing features",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Prisma", "Socket.IO", "Tailwind CSS"],
    tags: [
      { ar: "تجارة إلكترونية", en: "E-commerce" },
      { ar: "متكامل", en: "Full-stack" },
    ],
    category: "product",
    featured: true,
  },
  {
    slug: "mr-hafez-platform",
    title: { ar: "منصة مستر حافظ التعليمية", en: "Mr. Hafez Education Platform" },
    summary: {
      ar: "منصة تعليمية مبنية بـ Next.js مع مصادقة، إدارة محتوى، ودعم لغات متعددة.",
      en: "Educational platform built with Next.js featuring authentication, content management, and multi-language support.",
    },
    description: {
      ar: "منصة تعليمية لمستر حافظ العطار. مبنية بـ Next.js مع نظام مصادقة، قاعدة بيانات Prisma، إدارة صلاحيات، ودعم تعدد اللغات لتقديم تجربة تعليمية منظمة.",
      en: "An educational platform for Mr. Hafez Alatter. Built with Next.js, featuring authentication, a Prisma database, role-based permissions, and multi-language support for a structured learning experience.",
    },
    highlights: {
      ar: [
        "نظام مصادقة وحسابات مستخدمين",
        "إدارة محتوى تعليمي وقاعدة بيانات Prisma",
        "دعم تعدد اللغات",
        "واجهة حديثة متجاوبة",
      ],
      en: [
        "Authentication and user accounts",
        "Educational content management with Prisma",
        "Multi-language support",
        "Modern responsive interface",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Prisma", "NextAuth", "next-intl"],
    tags: [
      { ar: "تعليم", en: "Education" },
      { ar: "متكامل", en: "Full-stack" },
    ],
    category: "product",
  },
  {
    slug: "gym-management",
    title: { ar: "نظام إدارة الجيم", en: "Gym Management System" },
    summary: {
      ar: "تطبيق ويب لإدارة الجيم والاشتراكات مع مصادقة ولوحة تحكم وواجهة متعددة اللغات.",
      en: "Web app for gym and subscription management with authentication, dashboard, and multi-language UI.",
    },
    description: {
      ar: "نظام إدارة لجيم مبني بـ Next.js وPrisma. يدعم إدارة المستخدمين والاشتراكات، مع واجهة حديثة، مصادقة، ودعم العربية والإنجليزية.",
      en: "A gym management system built with Next.js and Prisma. It supports user and subscription management, with a modern UI, authentication, and Arabic/English support.",
    },
    highlights: {
      ar: [
        "إدارة أعضاء واشتراكات",
        "مصادقة NextAuth وقاعدة بيانات Prisma",
        "واجهة حديثة مع دعم الوضع الداكن",
        "دعم العربية والإنجليزية",
      ],
      en: [
        "Member and subscription management",
        "NextAuth authentication with Prisma database",
        "Modern UI with dark mode support",
        "Arabic and English support",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Prisma", "NextAuth", "next-intl", "Tailwind CSS"],
    tags: [
      { ar: "إدارة", en: "Management" },
      { ar: "متكامل", en: "Full-stack" },
    ],
    category: "product",
  },
  {
    slug: "physiofix",
    title: { ar: "PhysioFix — علاج طبيعي منزلي", en: "PhysioFix Home Physiotherapy" },
    summary: {
      ar: "موقع هبوط لخدمة علاج طبيعي منزلي لكبار السن في القاهرة والجيزة مع تركيز على تحويل الزوار إلى حجوزات.",
      en: "Landing page for an elderly home physiotherapy service in Cairo & Giza, focused on converting visitors into bookings.",
    },
    description: {
      ar: "موقع تسويقي لخدمة PhysioFix للعلاج الطبيعي المنزلي. مصمم لتحويل زيارات إعلانات جوجل إلى مكالمات وحجوزات عبر واتساب والهاتف والنموذج، مع واجهة عربية سريعة ومتجاوبة.",
      en: "A marketing website for PhysioFix home physiotherapy. Designed to convert Google Ads traffic into calls and bookings via WhatsApp, phone, and forms, with a fast responsive Arabic-first UI.",
    },
    highlights: {
      ar: [
        "صفحات هبوط محسنة للتحويل",
        "دعم اللغة العربية وواجهة متجاوبة",
        "نماذج حجز وتواصل سريعة",
        "بنية Next.js حديثة وأداء عالي",
      ],
      en: [
        "Conversion-focused landing experience",
        "Arabic support and responsive layout",
        "Fast booking and contact flows",
        "Modern Next.js architecture and strong performance",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "next-intl", "Zod"],
    tags: [
      { ar: "صفحة هبوط", en: "Landing Page" },
      { ar: "صحة", en: "Healthcare" },
    ],
    category: "product",
  },
  {
    slug: "restaurant-menu",
    title: { ar: "قائمة مطعم رقمية", en: "Digital Restaurant Menu" },
    summary: {
      ar: "تطبيق قائمة مطعم رقمية مبني بـ Next.js مع تكامل Supabase وواجهة سريعة.",
      en: "Digital restaurant menu app built with Next.js with Supabase integration and a fast UI.",
    },
    description: {
      ar: "تطبيق ويب لعرض قائمة مطعم بشكل رقمي أنيق وسريع. يستخدم Next.js مع Supabase لإدارة البيانات وعرض الأصناف بطريقة منظمة ومتجاوبة.",
      en: "A web app for displaying a restaurant menu in a clean, fast digital experience. Built with Next.js and Supabase for data management and responsive item browsing.",
    },
    highlights: {
      ar: [
        "عرض أصناف منظم وسريع",
        "تكامل Supabase للبيانات",
        "واجهة متجاوبة مناسبة للموبايل",
        "مبني بـ Next.js وTypeScript",
      ],
      en: [
        "Clean and fast menu browsing",
        "Supabase data integration",
        "Mobile-friendly responsive UI",
        "Built with Next.js and TypeScript",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    tags: [
      { ar: "منتج", en: "Product" },
      { ar: "قائمة رقمية", en: "Digital Menu" },
    ],
    category: "product",
  },
  {
    slug: "manage-engineers",
    title: { ar: "إدارة المهندسين والحضور", en: "Manage Engineers" },
    summary: {
      ar: "نظام لتتبع حضور المهندسين والورديات والإجازات مع صلاحيات مدير ومهندس.",
      en: "System for tracking engineer attendance, shifts, and holidays with manager and engineer roles.",
    },
    description: {
      ar: "تطبيق لإدارة فرق المهندسين يتتبع الحضور والانصراف والورديات النهارية والليلية وطلبات الإجازات. مبني بـ Next.js وSupabase مع صلاحيات وصول حسب الدور.",
      en: "An app for managing engineering teams that tracks check-in/out, day/night shifts, and holiday requests. Built with Next.js and Supabase with role-based access control.",
    },
    highlights: {
      ar: [
        "تسجيل حضور وانصراف وتتبع الورديات",
        "طلبات إجازة بموافقة المدير",
        "مصادقة وصلاحيات عبر Supabase",
        "واجهة واضحة مبنية بـ Next.js",
      ],
      en: [
        "Check-in/out and shift tracking",
        "Holiday requests with manager approval",
        "Auth and access control via Supabase",
        "Clean Next.js interface",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    tags: [
      { ar: "إدارة", en: "Management" },
      { ar: "SaaS", en: "SaaS" },
    ],
    category: "product",
  },
  {
    slug: "wedding-invite-sief",
    title: { ar: "دعوة زفاف سيف", en: "Sief Wedding Invitation" },
    summary: {
      ar: "موقع دعوة زفاف تفاعلي بتصميم عصري وتأثيرات حركية مميزة ومنشور على Vercel.",
      en: "Interactive wedding invitation website with modern design, smooth motion, and live on Vercel.",
    },
    description: {
      ar: "موقع دعوة زفاف مبني بـ Next.js مع تأثيرات GSAP وحركة سلسة وتجربة مخصصة للضيوف. تم نشره على Vercel.",
      en: "A wedding invitation website built with Next.js featuring GSAP animations, smooth motion, and a guest-focused experience. Deployed on Vercel.",
    },
    highlights: {
      ar: [
        "تأثيرات حركية GSAP سلسة",
        "تصميم مخصص وتجربة ضيوف مميزة",
        "متجاوب ويعمل بسرعة",
        "منشور على Vercel",
      ],
      en: [
        "Smooth GSAP animations",
        "Custom design and guest-focused experience",
        "Responsive and fast",
        "Deployed on Vercel",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS"],
    tags: [
      { ar: "مباشر", en: "Live" },
      { ar: "تفاعلي", en: "Interactive" },
    ],
    category: "personal",
    href: "https://siefweddding.vercel.app",
  },
  {
    slug: "basmala-osama-wedding",
    title: { ar: "دعوة زفاف بسملة وأسامة", en: "Basmala & Osama Wedding Invitation" },
    summary: {
      ar: "دعوة زفاف سينمائية ثنائية اللغة مع مشاهد ثلاثية الأبعاد وتأثيرات حركية.",
      en: "A cinematic bilingual wedding invitation with 3D scenes and motion effects.",
    },
    description: {
      ar: "تجربة دعوة زفاف سينمائية ثنائية اللغة (عربي/إنجليزي) مبنية بـ Next.js وReact Three Fiber. تجمع بين مشاهد ثلاثية الأبعاد، حركة Framer Motion، وتصميم فاخر.",
      en: "A cinematic bilingual (Arabic/English) wedding invitation built with Next.js and React Three Fiber. It combines 3D scenes, Framer Motion animations, and a premium visual design.",
    },
    highlights: {
      ar: [
        "مشاهد ثلاثية الأبعاد باستخدام Three.js",
        "تجربة ثنائية اللغة عربي/إنجليزي",
        "حركات وانتقالات سينمائية",
        "تصميم فاخر ومتجاوب",
      ],
      en: [
        "3D scenes using Three.js",
        "Bilingual Arabic/English experience",
        "Cinematic motion and transitions",
        "Premium responsive design",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
    tags: [
      { ar: "3D", en: "3D" },
      { ar: "تفاعلي", en: "Interactive" },
    ],
    category: "personal",
  },
  {
    slug: "electrochemistry-lectures",
    title: { ar: "منصة محاضرات الكيمياء الفيزيائية", en: "Physical Chemistry Lectures Platform" },
    summary: {
      ar: "موقع تعليمي لمحاضرات الكيمياء الفيزيائية لمرحلة الدراسات العليا مع دروس ومسائل تفاعلية.",
      en: "Educational website for postgraduate physical chemistry lectures with lessons and interactive problem sets.",
    },
    description: {
      ar: "موقع تعليمي ثابت مبني بـ Next.js لمادة الكيمياء الفيزيائية لمرحلة الدراسات العليا. يحتوي على دروس الكهروكيمياء والتحليل الطيفي، مسائل محلولة، ورسوم توضيحية ومعادلات علمية.",
      en: "A statically generated Next.js educational site for postgraduate physical chemistry. It includes electrochemistry and spectroscopy lessons, solved problem sets, figures, and scientific equations.",
    },
    highlights: {
      ar: [
        "دروس ومسائل محلولة للكيمياء الفيزيائية",
        "عرض معادلات علمية ورسوم توضيحية",
        "موقع ثابت سريع ومتجاوب",
        "مبني بـ Next.js وTypeScript",
      ],
      en: [
        "Lessons and solved problem sets",
        "Scientific equations and figures rendering",
        "Fast static and mobile-first site",
        "Built with Next.js and TypeScript",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "KaTeX", "Tailwind CSS"],
    tags: [
      { ar: "تعليم", en: "Education" },
      { ar: "محتوى علمي", en: "Scientific Content" },
    ],
    category: "personal",
    repo: "https://github.com/yossefAlatter/physical-chemistry--post-graduated",
  },
  {
    slug: "finance-boot",
    title: { ar: "Finance Boot — بوت واتساب مالي", en: "Finance Boot WhatsApp Bot" },
    summary: {
      ar: "بوت واتساب ذكي يستقبل رسائل صوتية بالعربية المصرية ويحوّلها إلى ردود ونصوص منظمة.",
      en: "WhatsApp AI bot that takes Egyptian Arabic voice input and responds with structured text output.",
    },
    description: {
      ar: "بوت واتساب مبني بـ Node.js يستخدم معالجة الصوت والذكاء الاصطناعي لفهم الرسائل الصوتية باللهجة المصرية والرد عليها. يعتمد على Baileys وGroq وFFmpeg مع تخزين محلي.",
      en: "A Node.js WhatsApp bot that uses audio processing and AI to understand Egyptian Arabic voice messages and respond intelligently. Built with Baileys, Groq, FFmpeg, and local storage.",
    },
    highlights: {
      ar: [
        "إدخال صوتي باللهجة المصرية",
        "تفريغ صوتي ورد ذكي",
        "تكامل WhatsApp عبر Baileys",
        "تخزين محلي ومعالجة وسائط FFmpeg",
      ],
      en: [
        "Egyptian Arabic voice input",
        "Speech transcription and smart replies",
        "WhatsApp integration via Baileys",
        "Local storage and FFmpeg media processing",
      ],
    },
    stack: ["Node.js", "TypeScript", "Baileys", "Groq SDK", "SQLite", "FFmpeg"],
    tags: [
      { ar: "بوت", en: "Bot" },
      { ar: "ذكاء اصطناعي", en: "AI" },
    ],
    category: "personal",
  },
  {
    slug: "python-algorithms",
    title: { ar: "مشروع خوارزميات بايثون", en: "Python Algorithms Project" },
    summary: {
      ar: "مجموعة تطبيقات عملية لخوارزميات وهياكل بيانات ومفاهيم برمجية في بايثون.",
      en: "A practical collection of algorithms, data structures, and programming concepts implemented in Python.",
    },
    description: {
      ar: "مشروع جامعي/تطبيقي يضم تنفيذات متنوعة في بايثون مثل البحث، الترتيب، التعامل مع الملفات، هياكل البيانات، وواجهات بسيطة باستخدام Tkinter.",
      en: "A practical Python project containing implementations of searching, sorting, file handling, data structures, and simple Tkinter interfaces.",
    },
    highlights: {
      ar: [
        "تنفيذ خوارزميات بحث وترتيب",
        "التعامل مع الملفات وهياكل البيانات",
        "أمثلة OOP وواجهات Tkinter",
        "تنظيم أمثلة عملية للتعلم",
      ],
      en: [
        "Search and sort algorithm implementations",
        "File handling and data structures",
        "OOP examples and Tkinter UIs",
        "Organized practical learning examples",
      ],
    },
    stack: ["Python", "Tkinter", "Algorithms", "Data Structures"],
    tags: [
      { ar: "بايثون", en: "Python" },
      { ar: "أساسيات", en: "Fundamentals" },
    ],
    category: "personal",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
