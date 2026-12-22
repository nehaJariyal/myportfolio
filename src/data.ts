export const profile = {
  name: 'Neha Kumari',
  initials: 'NK',
  role: 'Software Developer @ Antier Solutions',
  tagline: 'Always building. Always the cleaner design. Always services that scale.',
  email: 'Nehajariyal2001@gmail.com',
  location: 'Himachal Pradesh, India',
};

export const stats = [
  { label: 'Years Exp', value: '2+' },
  { label: 'Tech Stack', value: '20+' },
  { label: 'API Styles', value: 'REST, gRPC' },
  { label: 'Focus', value: 'Microservices' },
];

export const marqueeSkills = [
  'JavaScript', 'TypeScript', 'Python', 'Node.js', 'Express.js', 'REST APIs',
  'gRPC', 'Microservices', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis',
  'Kafka', 'BullMQ', 'Docker', 'CI/CD', 'PM2', 'Postman', 'Stripe', 'Linux',
];

export const profileFields = [
  { key: 'name', value: 'Neha Kumari' },
  { key: 'role', value: 'Software Developer' },
  { key: 'company', value: 'Antier Solutions — Mohali, India' },
  { key: 'location', value: 'Himachal Pradesh, India' },
  { key: 'experience', value: '2+ years' },
  { key: 'focus', value: 'Backend · Microservices' },
  { key: 'stack', value: 'Node.js · TypeScript · gRPC · Kafka' },
  { key: 'education', value: 'MCA, Kurukshetra University' },
  { key: 'email', value: 'Nehajariyal2001@gmail.com' },
];

export const traits = [
  {
    icon: '🔌',
    title: 'API Designer',
    text: 'REST for clients and gRPC between services, with clear contracts.',
  },
  {
    icon: '📨',
    title: 'Event Driven',
    text: 'Kafka and BullMQ keep services decoupled and async work reliable.',
  },
  {
    icon: '🐳',
    title: 'Ships It',
    text: 'Docker, CI/CD and PM2 take code from commit to deployment.',
  },
  {
    icon: '🗄️',
    title: 'Data Minded',
    text: 'MySQL schemas and Redis caching built for fast, safe access.',
  },
];

export const experience = {
  period: 'Aug 2024 — Present',
  title: 'Software Developer',
  company: 'Antier Solutions Pvt. Ltd. — Mohali, India',
  points: [
    { text: 'Develop and maintain backend microservices using Node.js, Express.js, JavaScript and TypeScript.', strong: ['Node.js', 'Express.js', 'JavaScript', 'TypeScript'] },
    { text: 'Build payroll and banking platform features, including on-chain token minting and burning.', strong: ['token minting', 'burning'] },
    { text: 'Design and implement REST and gRPC APIs for communication between independent services.', strong: ['REST', 'gRPC'] },
    { text: 'Use Kafka and BullMQ for event-driven, asynchronous processing across services.', strong: ['Kafka', 'BullMQ'] },
    { text: 'Integrate services with MySQL and Redis caching for reliable, fast data access.', strong: ['MySQL', 'Redis'] },
    { text: 'Containerise services with Docker and manage deployments using PM2.', strong: ['Docker', 'PM2'] },
    { text: 'Set up and maintain CI/CD pipelines to automate build, test and deployment.', strong: ['CI/CD'] },
    { text: 'Use Postman for API testing across development and deployment workflows.', strong: ['Postman'] },
  ],
};

export const skillGroups = [
  {
    name: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python'],
  },
  {
    name: 'Backend & Architecture',
    items: ['Node.js', 'Express.js', 'REST APIs', 'gRPC', 'Microservices'],
  },
  {
    name: 'Databases & Messaging',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'BullMQ'],
  },
  {
    name: 'Tools & DevOps',
    items: ['Docker', 'CI/CD', 'PM2', 'Postman', 'Stripe', 'Linux'],
  },
];

export const projects = [
  {
    icon: '🏦',
    tag: 'Backend',
    title: 'Banking & Payroll Platform',
    text: 'Microservices-based payroll and banking platform, similar to Zoho Payroll, with on-chain token minting and burning.',
    points: [
      'Clear service boundaries: gRPC between services, REST for client-facing endpoints.',
      'Kafka messaging for decoupled async workflows, Redis for frequently used data.',
      'MySQL schemas with Sequelize ORM; Docker services deployed through CI/CD.',
    ],
    tech: ['Node.js', 'TypeScript', 'Microservices', 'gRPC', 'Kafka', 'MySQL', 'Sequelize', 'Redis', 'Docker', 'CI/CD'],
  },
];

export const education = [
  {
    degree: 'MCA — Master of Computer Applications',
    school: 'Kurukshetra University',
    period: '2025 — 2027',
    status: 'In progress',
  },
  {
    degree: 'PG Diploma — Multilingual Computer Application',
    school: 'CDAC',
    period: '2021 — 2022',
    status: 'Completed',
  },
  {
    degree: 'MERN Stack Training',
    school: 'ASB',
    period: '6 Months',
    status: 'Completed',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Connect', href: '#connect' },
];
