// All content for the portfolio, sourced from Sovan_Pradhan_Resume_v7 and github.com/SovanPradhan-dev

export const profile = {
  name: 'Sovan Pradhan',
  first: 'Sovan',
  last: 'Pradhan',
  role: 'Full Stack Developer',
  subRole: 'Junior Engineer, R&D',
  company: 'SEPLE',
  location: 'Kolkata, India',
  email: 'sovanpradhan1000@gmail.com',
  phone: '+91 97490 13988',
  github: 'https://github.com/SovanPradhan-dev',
  linkedin: 'https://linkedin.com/in/sovanpradhan1000',
  resume: './Sovan_Pradhan_Resume.pdf',
  summary:
    'Full Stack Developer with production experience on enterprise IoT platforms deployed for major Indian banks. Built the Angular frontend of Swatch360, SEPLE\u2019s ThingsBoard-based product, and the Signal reporting console. Experienced in REST APIs, security remediation and full-stack MERN applications; 150+ LeetCode problems solved.',
  shortBio:
    'I build enterprise-grade IoT platforms by day and real-time MERN products by night \u2014 always chasing the intersection of solid engineering and delightful interfaces.',
  education: {
    degree: 'B.Tech, Computer Science & Engineering (Data Science)',
    school: 'Brainware University, Kolkata',
    period: '2022 \u2013 2026',
  },
  domains: ['Enterprise IoT', 'Banking Deployments', 'CCTV / NVR Analytics', 'App Security'],
  stats: [
    { value: 150, suffix: '+', label: 'LeetCode problems solved' },
    { value: 3, suffix: '', label: 'Indian banks served', note: 'BOI · Canara · SBI' },
    { value: 2, suffix: '', label: 'Enterprise IoT products', note: 'Swatch360 · Signal' },
    { value: 18, suffix: '', label: 'Public GitHub repositories' },
  ],
}

export const experience = {
  role: 'Junior Engineer, R&D',
  company: 'SEPLE',
  period: 'Apr 2026 \u2013 Present',
  location: 'Kolkata, India',
  focus: 'Enterprise IoT Platforms \u2014 Swatch360, NovaEdge ThingsBoard',
  blurb:
    'Engineering enterprise IoT platforms used by major Indian banks \u2014 frontend, reporting, security hardening and production reliability.',
  projects: [
    {
      name: 'Swatch360',
      subtitle: 'Enterprise IoT Platform Frontend',
      status: 'Company project \u00b7 SEPLE',
      tags: ['Angular', 'ThingsBoard', 'ui-ngx', 'HTML', 'CSS'],
      points: [
        {
          label: 'Platform Frontend',
          text: 'Built the frontend of Swatch360, SEPLE\u2019s product based on a modified open-source ThingsBoard, using Angular (ui-ngx).',
        },
        {
          label: 'Product UX',
          text: 'Developed dashboards, navigation, notification panels, loaders and the white-label theme and branding.',
        },
        {
          label: 'Notification Service',
          text: 'Built the platform\u2019s notification service for alarm alerts and notification workflows.',
        },
        {
          label: 'Banking Deployments',
          text: 'Built organizational hierarchies, device-to-branch mapping and dashboards for Bank of India, Canara Bank and SBI.',
        },
        {
          label: 'Access Control',
          text: 'Implemented hierarchy-based RBAC and entity-group authorization across user roles.',
        },
        {
          label: 'CCTV Analytics',
          text: 'Enhanced NVR recording analytics for Hikvision, CP Plus and Dahua with dynamic channels, heatmaps and six-month history.',
        },
        {
          label: 'Security Compliance (STQC)',
          text: 'Hardened the platform for STQC security compliance by fixing XSS, API input validation, OAuth error disclosure and access-control vulnerabilities.',
        },
        {
          label: 'Performance & Reliability',
          text: 'Optimized customer-data fetching in the User Management dashboard and stabilized production telemetry pipelines, REST APIs and rule-chain data flows.',
        },
      ],
    },
    {
      name: 'Signal',
      subtitle: 'ThingsBoard Report Console',
      status: 'Company project \u00b7 SEPLE',
      tags: ['FastAPI', 'Python', 'React', 'Vite', 'ThingsBoard API', 'JWT'],
      points: [
        {
          label: 'Report Engine',
          text: 'Built a service generating on-demand and scheduled PDF reports from ThingsBoard telemetry.',
        },
        {
          label: 'Stateless Auth',
          text: 'Designed a stateless FastAPI JWT backend that never persists user credentials.',
        },
      ],
    },
  ],
}

export const personalProjects = [
  {
    name: 'SmartHire',
    tagline: 'AI-Assisted Recruitment Platform',
    description:
      'A full-stack hiring platform with resume analysis, proctored assessments and multiple interview modes.',
    highlights: [
      'Built a full-stack platform with React, Express/MongoDB and a Python model service for resume analysis, secured with JWT and Google OAuth 2.0.',
      'Integrated MediaPipe facial tracking for proctored assessments, plus quiz, coding (Monaco Editor + compiler) and voice-based interfaces.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'MediaPipe', 'Google OAuth'],
    github: 'https://github.com/SovanPradhan-dev/SmartHire',
    accent: '#007aff',
    accentB: '#0057c7',
  },
  {
    name: 'RideTogether',
    tagline: 'Real-Time Group Ride Coordination',
    description:
      'Coordinate a shared trip with live maps, chat, checkpoints and trip-scoped emergency alerts.',
    highlights: [
      'Built live maps, chat and SOS alerts over Socket.IO, secured with rotating, hashed HttpOnly refresh sessions.',
      'Designed trip codes, role-based trip lifecycles and opt-in GPS sharing with sampled route history stored in MongoDB.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    github: 'https://github.com/SovanPradhan-dev/IAMARIDER',
    accent: '#007aff',
    accentB: '#0057c7',
  },
]

export const moreRepos = [
  { name: 'Vehicle_Connect', lang: 'JavaScript' },
  { name: 'JustRent', lang: 'JavaScript' },
  { name: 'NovaEdge-TB', lang: 'Java \u00b7 ThingsBoard' },
  { name: 'DECENT_CHATS', lang: 'JavaScript' },
  { name: 'CrossControl', lang: 'Kotlin' },
  { name: 'OpenCode-Power', lang: 'JavaScript' },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['Angular', 'React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Java', 'Python', 'FastAPI'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Mongoose', 'SQL'],
  },
  {
    title: 'Auth & Security',
    items: ['JWT', 'OAuth 2.0', 'Passport.js', 'bcrypt', 'RBAC', 'XSS / Input Validation'],
  },
  {
    title: 'Platforms & Tools',
    items: ['ThingsBoard', 'Git', 'GitHub', 'Postman', 'Maven', 'VS Code'],
  },
  {
    title: 'AI / ML',
    items: ['scikit-learn', 'NLTK', 'Model Integration'],
  },
]

export const marqueeWords = [
  'React', 'Three.js', 'Angular', 'ThingsBoard', 'Node.js', 'Express',
  'MongoDB', 'FastAPI', 'Python', 'Socket.IO', 'PostgreSQL', 'JWT',
  'GSAP', 'WebGL', 'GLSL', 'MediaPipe', 'Vite', 'Tailwind CSS',
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
