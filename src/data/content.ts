export type Lang = 'en' | 'tr';

export const links = {
  email: 'mailto:hello@asametulvi.dev',
  linkedin: 'https://www.linkedin.com/in/asametulvi/',
  github: 'https://github.com/asametulvi',
  x: 'https://x.com/ulvisamet_',
  instagram: 'https://www.instagram.com/ulvisamet_/',
};

export const content = {
  en: {
    title: 'Abdussamet Ulvi',
    description:
      'Abdussamet Ulvi is a software engineer building web applications with C# and .NET.',
    photoAlt: 'Portrait of Abdussamet Ulvi',
    role: 'Software Engineer',
    intro:
      'Engineer with experience in building reliable web applications and turning ideas into useful features.',
    linksLabel: 'Contact and social links',
    email: 'Email',
  },
  tr: {
    title: 'Abdussamet Ulvi',
    description:
      'Abdussamet Ulvi, C# ve .NET ile web uygulamaları geliştiren bir yazılım mühendisi.',
    photoAlt: 'Abdussamet Ulvi’nin portresi',
    role: 'Yazılım Mühendisi',
    intro:
      'Güvenilir web uygulamaları geliştirme ve fikirleri işe yarar özelliklere dönüştürme konusunda deneyimli mühendis.',
    linksLabel: 'İletişim ve sosyal medya bağlantıları',
    email: 'E-posta',
  },
} as const;
