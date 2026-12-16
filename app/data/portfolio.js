export const experience = [
  {
    period: '2026 — now',
    role: 'Open-source developer tooling',
    context: 'Neovim · Lua',
    summary:
      'Publishing small tools that remove friction from daily Flutter and CLI workflows, plus the dotfiles I actually run.',
    points: [
      'pubspec-assist.nvim — Telescope-powered pub.dev search and package manager inside Neovim.',
      'simulator-mobile.nvim — launch and manage Android virtual devices without leaving the editor.',
      'codex-panel.nvim and Hyprland dotfiles — a reproducible daily setup on Arch Linux.',
    ],
    stack: 'Lua · Neovim · Shell',
  },
  {
    period: 'Oct — Nov 2026',
    role: 'Campus marketplace product work',
    context: 'POLMED student businesses',
    summary:
      'Built multi-vendor platforms where students open a shop, sell products or services, and deliver around campus.',
    points: [
      'business-development — marketplace for products, services, shops, and preloved items.',
      'Mahapreneur — multi-vendor storefronts with product, service, and on-campus delivery flows.',
      'Kawan Tenang — anonymous mental-health support with a forum, private counseling, and face verification.',
    ],
    stack: 'Laravel · Vue · Nuxt',
  },
  {
    period: 'Aug — Oct 2026',
    role: 'Mobile app development',
    context: 'Flutter · Firebase · Supabase',
    summary:
      'Shipped Flutter apps for barbershop commerce and soil analysis, backed by managed backends and a FastAPI service.',
    points: [
      'SalonHub v2 — barbershop commerce app with Firebase and Supabase data.',
      'SoilSense (farm-thrive) — soil measurement app with a FastAPI backend and crop recommendations.',
      'Shared public Flutter curricula covering 67 modules from Dart basics to GetX, Firebase, and Supabase.',
    ],
    stack: 'Flutter · Dart · Firebase · FastAPI',
  },
  {
    period: 'May — Aug 2026',
    role: 'Full-stack web systems',
    context: 'Village institutions and local businesses',
    summary:
      'Built Laravel systems for a village government and local UMKM, including payments, email, and late-fee rules.',
    points: [
      'webProfile-Desa and webBumdes — village profile and enterprise portals for Desa Marindal 2.',
      'MsLibrary — digital library with membership payments and Resend email notifications.',
      'Sibayak Adventure and web-mobile-expedisi — gear rental and freight management with payment and billing flows.',
    ],
    stack: 'Laravel · PHP · MySQL · Midtrans · Resend',
  },
  {
    period: '2025 — early 2026',
    role: 'Foundation and self-taught practice',
    context: 'Medan, Indonesia',
    summary:
      'Started from Linux tooling and language exercises, then worked up to full products and shared learning notes.',
    points: [
      'Native PHP MVC, Java Android puzzle game, and a C++ basics syllabus.',
      'LazyVim, NvChad, Starship, and Hyprland configurations used daily.',
      'Learning documentation published as public references for other beginners.',
    ],
    stack: 'PHP · Java · C++ · Lua',
  },
];

export const projects = [
  {
    id: '01',
    repo: 'MsLibrary-with-Payment-Gateway-and-Resend-email',
    name: 'LibraryMS',
    language: 'Laravel / PHP',
    description: 'Digital library management with loans, payments, and email notifications.',
    cover: '/covers/work/ms-library.png',
  },
  {
    id: '02',
    repo: 'sibayak-adventure-with-payget-Resend',
    name: 'Sibayak Adventure',
    language: 'Laravel / PHP',
    description: 'Outdoor gear rental, booking, payment, and late-fee management.',
    cover: '/covers/work/sibayak-adventure.png',
  },
  {
    id: '03',
    repo: 'farm-thrive',
    name: 'SoilSense',
    language: 'Flutter / FastAPI',
    description: 'Soil analysis and crop recommendations for smarter farming.',
    cover: '/covers/work/soil-sense.png',
  },
  {
    id: '04',
    repo: 'business-development',
    name: 'Business Development',
    language: 'Laravel / PHP',
    description: 'A marketplace for student products, services, shops, and preloved items.',
    cover: '/covers/work/business-development.png',
  },
  {
    id: '05',
    repo: 'webProfile-Desa',
    name: 'Desa Marindal 2',
    language: 'Laravel / PHP',
    description: 'Official village profile and information portal.',
    cover: '/covers/work/web-profile-desa.png',
  },
  {
    id: '06',
    repo: 'webBumdes',
    name: 'BUMDes Marindal 2',
    language: 'Laravel / PHP',
    description: 'Village enterprise portal and local MSME directory.',
    cover: '/covers/work/web-bumdes.png',
  },
  {
    id: '07',
    repo: 'Mahapreneur',
    name: 'Mahapreneur',
    language: 'Vue / Nuxt',
    description: 'A multi-vendor marketplace for student businesses.',
    cover: '/covers/work/mahapreneur.png',
  },
  {
    id: '08',
    repo: 'kawan-tenang',
    name: 'Kawan Tenang',
    language: 'Laravel / PHP',
    description: 'Community support, private counseling, and identity verification.',
    cover: '/covers/work/kawan-tenang.png',
  },
  {
    id: '09',
    repo: 'salonhub_v2',
    name: 'SalonHub',
    language: 'Flutter / Dart',
    description: 'Barbershop commerce mobile application.',
    cover: '/covers/work/salonhub.png',
  },
  {
    id: '10',
    repo: 'web-mobile-expedisi',
    name: 'PT. Antar Barang',
    language: 'Laravel / PHP',
    description: 'Expedition and freight management system.',
    cover: '/covers/work/antar-barang.png',
  },
];
