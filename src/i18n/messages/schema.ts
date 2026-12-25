export type DictionarySchema = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    hireMe: string;
    menu: string;
  };
  hero: {
    badge: string;
    hello: string;
    name: string;
    nameAccent: string;
    rolePrefix: string;
    typewriter: string[];
    description: string;
    viewWork: string;
    getInTouch: string;
    findMe: string;
    code: {
      name: string;
      role: string;
      location: string;
      experience: string;
    };
  };
  marquee: string[];
  skills: {
    section: string;
    title: string;
    titleAccent: string;
    description: string;
    stats: { value: string; label: string }[];
    note: string;
    groups: {
      category: string;
      items: { name: string; level: number }[];
    }[];
  };
  experience: {
    section: string;
    title: string;
    titleAccent: string;
    introTitle: string;
    introBody: string;
    workWithMe: string;
    current: string;
    jobs: {
      role: string;
      company: string;
      location: string;
      period: string;
      current: boolean;
      points: string[];
    }[];
  };
  projects: {
    section: string;
    title: string;
    titleAccent: string;
    viewProject: string;
    backToProjects: string;
    liveDemo: string;
    sourceCode: string;
    overview: string;
    highlights: string;
    techStack: string;
    notFound: string;
    notFoundDesc: string;
  };
  contact: {
    section: string;
    title: string;
    titleAccent: string;
    description: string;
    location: string;
    sayHello: string;
    labels: { email: string; phone: string; linkedin: string; github: string };
  };
  footer: {
    crafted: string;
    built: string;
  };
  common: {
    language: string;
    languageShort: string;
    switchTo: string;
  };
};
