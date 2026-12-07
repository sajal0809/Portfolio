export const profile = {
  name: 'Sajal Sameer',
  role: 'C++ Software Engineer',
  company: 'Samsung Research Institute',
  email: 'sajal.sameer12345@gmail.com',
  phone: '+91 85446 33677',
  phoneHref: 'tel:+918544633677',
  linkedin: 'https://linkedin.com/in/sajal-sameer',
  resume: './Sajal_Sameer_Resume.pdf',
}

export const stats = [
  { value: 1, suffix: 'M+', label: 'financed TVs running TVGuard' },
  { value: 71, suffix: '%', label: 'memory usage cut' },
  { value: 40, suffix: '%', label: 'less financing abuse' },
  { value: 600, suffix: '+', label: 'LeetCode problems solved' },
]

// Each skill becomes a physics body in the hero sandbox.
export const skillGroups = {
  lang: ['C++', 'C', 'C#', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  fw: ['.NET', 'Tizen NUI', 'Spring Boot', 'React.js', 'Node.js', 'Next.js', 'MediaPipe', 'Bootstrap', 'Tailwind CSS'],
  core: ['Operating Systems', 'DSA', 'OOP', 'DBMS'],
  tools: ['Git', 'Perforce', 'Postman', 'Firebase', 'PostgreSQL', 'Supabase'],
  ai: ['Claude', 'Cursor', 'Cline'],
}

export const skillLabels = {
  lang: 'Languages',
  fw: 'Frameworks and libraries',
  core: 'Core CS',
  tools: 'Tools and platforms',
  ai: 'AI coding tools',
}

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Samsung Research Institute',
    date: 'Jul 2024 — Present',
    parts: [
      {
        title: 'TVGuard',
        blurb:
          'An EMI-based device-financing platform for remote control, usage restrictions and payment-based access enforcement, scaled to 1M+ financed TVs across global markets.',
        points: [
          ['Reduced financing abuse by 40%', ' with a C++ fraud-control service defending against tampering, factory resets, region spoofing and offline bypass.'],
          ['Cut memory usage by 71%', ' by replacing a persistent daemon with a cold-boot activator architecture.'],
          ['Secure offline unlocking across 20K+', ' rural, low-connectivity deployments using device-bound encrypted OTPs.'],
          ['Halved support escalations', ' and doubled partner onboarding speed with a Tizen .NET user app, payment-driven enforcement services and a React.js partner portal.'],
        ],
      },
      {
        title: 'Workout Tracker',
        points: [
          ['C++ background service on Tizen TV', ' (Samsung MCF) for device discovery, session management and JSON message routing between Galaxy Watch and TV.'],
          ['TIDL RPC-based IPC', ' with C#/.NET for bidirectional streaming and state sync, feeding a NUI overlay built on the Observer pattern and ChangeNotifier.'],
          ['vconf key monitoring', ' to manage overlay transitions, with a 2-second auto-restore timer.'],
          ['80+ languages', ' of localized Daily+ previews, plus Bixby, KPI analytics, OLED burn-in prevention, accessibility and configurable widgets.'],
        ],
      },
    ],
  },
  {
    role: 'SDE Intern',
    company: 'BuzzOnEarth',
    date: 'Jun 2023 — Jul 2023',
    link: { label: 'India MUN', href: 'https://indiamun.org/' },
    parts: [
      {
        points: [
          ['Onboarded 5,000+ students', ' for India MUN programs through a responsive React.js + Firebase registration platform.'],
          ['Firebase auth + realtime database', ' integration, with registration tracking and automated certificate generation.'],
          ['100+ schools onboarded', ' through an affiliate program module that boosted registrations by 30%.'],
        ],
      },
    ],
  },
]

export const projects = [
  {
    name: 'MockPanel',
    icon: '{ ◉ }',
    live: 'https://mockpanel-ai.vercel.app/',
    blurb: 'A full-stack AI interview platform with a voice interviewer that runs resume, coding and system-design rounds.',
    points: [
      'Low-latency voice pipeline (STT → LLM → TTS) with hedged failover across Gemini and Groq after 1.8 s.',
      'Rubric-based weighted scoring with partial credit, company-specific weights and PDF reports.',
      'MediaPipe face/pose proctoring plus tab-switch and copy-paste detection for an integrity score.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini', 'MediaPipe', 'Vercel'],
  },
  {
    name: 'Reserve Parking',
    icon: '[ P ]',
    live: 'https://reserve-parking-tan.vercel.app/',
    blurb: 'A parking reservation platform where users pre-book mall parking bays by the hour.',
    points: [
      'Prevented double bookings under concurrency with a PostgreSQL exclusion constraint.',
      'Automated expiry of unpaid holds and no-shows using pg_cron jobs.',
      'Razorpay integration with HMAC-SHA256 webhook verification, idempotent confirmation and automated partial refunds.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Razorpay'],
  },
]

export const awards = [
  ['Samsung Competency Professional', ' certification for technical excellence and problem-solving.'],
  ['3★ on CodeChef', ' (max 1628) · Global Rank 71 in Starters 100, Div 3.'],
  ['600+', ' problems solved on LeetCode.'],
]
