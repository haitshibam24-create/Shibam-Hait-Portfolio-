import { Project, Skill, ExperienceItem, Certification, AchievementMetric, GithubStat } from '../types';

export const PERSONAL_INFO = {
  name: 'SHIBAM HAIT',
  title: 'Computer Science & Engineering Student | AI & Software Developer',
  subtitle: 'Building intelligent, interactive and impactful digital experiences with code.',
  avatar: '/shibam_hait.svg',
  email: 'shibamhait2.0@gmail.com',
  github: 'https://github.com/shibam69-stack',
  linkedin: 'https://www.linkedin.com/in/shibam-hait-96b279389?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  location: 'Kolkata, West Bengal, India',
  university: 'B.Tech Computer Science & Engineering (2025 - 2029)',
  status: 'Available for Software Engineering & AI Internships/Full-time Roles',
  bio: `I am a forward-thinking B.Tech Computer Science & Engineering student with a deep passion for Artificial Intelligence, Autonomous Agents, Full-Stack Software Development, and modern Interactive Web Technologies. Driven by curiosity and technical rigor, I specialize in crafting full-stack AI-driven software, low-latency microservices, and immersive user experiences that combine elegant design with robust engineering.`
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'hire-me-ai',
    title: 'Hire Me AI',
    subtitle: 'AI-Powered Career & Technical Interview Simulation Suite',
    description: 'An end-to-end intelligent hiring platform providing real-time AI resume analysis, automated mock interview simulations with live voice/text feedback, and target job role matching algorithms.',
    detailedDescription: 'Hire Me AI empowers job seekers and engineers by analyzing CVs against role specifications, simulating live technical whiteboard interviews with dynamic follow-up questions, and providing detailed actionable scorecards on code clarity, speed, and communication.',
    category: 'AI Apps',
    tags: ['React', 'TypeScript', 'Gemini AI API', 'Node.js', 'Express', 'Tailwind CSS'],
    features: [
      'Interactive Resume & Skills Gap Analyzer',
      'Voice & Text Technical Interview Simulator',
      'Real-time Code Quality & Algorithmic Scoring',
      'Automated Tailored Cover Letter Generator'
    ],
    githubUrl: 'https://github.com/shibamhait/hire-me-ai',
    liveDemoUrl: '#demo-hire-me-ai',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    threeDType: 'neural'
  },
  {
    id: 'visnu-ai',
    title: 'VISNU AI',
    subtitle: 'Autonomous Conversational Voice & Task Assistant',
    description: 'A futuristic voice-activated AI assistant capable of natural multi-turn speech interaction, real-time web grounding, intelligent search queries, and voice control.',
    detailedDescription: 'Built with modern Web Speech APIs and high-speed LLM processing, VISNU AI functions as a personal desktop command assistant. It responds with audio synthesis, executes system commands, generates real-time code snippets, and remembers conversation context across sessions.',
    category: 'AI Apps',
    tags: ['React', 'Web Speech Synthesis API', 'Google Cloud AI', 'Node.js', 'Tailwind CSS'],
    features: [
      'Multi-modal Voice Input & Natural Audio Output',
      'Real-time Search Grounding & Code Assistant',
      'Customizable Voice Personas & Response Velocity',
      'Interactive Visual Audio Waveform Equalizer'
    ],
    githubUrl: 'https://github.com/shibamhait/visnu-ai',
    liveDemoUrl: '#demo-visnu-ai',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    threeDType: 'voice'
  },
  {
    id: 'spotify-music-app',
    title: 'Cyber Beats - Spotify-Style Web App',
    subtitle: 'Modern High-Fidelity Audio Streaming & Visualizer',
    description: 'A responsive, high-performance music streaming application featuring real-time Web Audio API frequency visualizers, playlist curation, audio lyrics syncing, and custom sound controls.',
    detailedDescription: 'Designed with a sleek cyberpunk dark mode interface, Cyber Beats provides instantaneous audio playback, seamless track transitions, dynamic color palettes extracted from album art, volume/equalizer controls, and local storage favorite lists.',
    category: 'Full Stack',
    tags: ['React', 'TypeScript', 'Web Audio API', 'RapidAPI', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Real-time Web Audio Frequency Spectrum Visualizer',
      'Dynamic Audio Waveform & Equalizer Controls',
      'Instant Search, Artist Discovery & Playlist Curation',
      'Responsive Floating Persistent Audio Player'
    ],
    githubUrl: 'https://github.com/shibamhait/cyber-beats-spotify',
    liveDemoUrl: '#demo-spotify-app',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    threeDType: 'audio'
  },
  {
    id: 'interactive-cyber-arcade',
    title: 'Cyber Arcade 3D',
    subtitle: 'Browser-Based Gaming Engine with Animated Particle Graphics',
    description: 'A suite of retro-futuristic browser games featuring Cyber Snake 3D, Quantum Memory Matrix, and AI Pong with particle physics, leaderboard scoring, and retro synth sound effects.',
    detailedDescription: 'Built directly in HTML5 Canvas and React with high-FPS game loops, particle collision systems, local high score tracking, and custom synthesized Web Audio sound FX for immersive arcade gameplay.',
    category: 'Web & Games',
    tags: ['React', 'HTML5 Canvas', 'Three.js / WebGL', 'Web Audio API', 'Tailwind CSS'],
    features: [
      '3 Playable Games: Cyber Snake, Quantum Memory, AI Pong',
      'WebGL Particle Explosions & Neon Sound Synth',
      'Local & Global High Score Leaderboards',
      'Full Keyboard & Touch Control Support'
    ],
    githubUrl: 'https://github.com/shibamhait/cyber-arcade-3d',
    liveDemoUrl: '#demo-cyber-arcade',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    threeDType: 'arcade'
  },
  {
    id: 'ai-agent-nexus',
    title: 'Nexus Autonomous AI Agent Suite',
    subtitle: 'Multi-Agent Orchestration & Code Generator',
    description: 'An autonomous multi-agent framework designed to break down complex user goals into sub-tasks, execute automated research, write clean code, and verify outputs.',
    detailedDescription: 'Leverages structured prompt pipelines and tool-calling capabilities to perform deep research, organize multi-step developer workflows, and format code architectures in real-time.',
    category: 'AI Apps',
    tags: ['TypeScript', 'Gemini Pro', 'Express', 'Python', 'Docker', 'GCP'],
    features: [
      'Multi-Agent Decomposition Engine',
      'Automated Web Scraping & Synthesis',
      'Real-time Execution Logs & DAG Visualizer',
      'Exportable Code Artefacts'
    ],
    githubUrl: 'https://github.com/shibamhait/nexus-ai-agents',
    liveDemoUrl: '#demo-nexus-agents',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    threeDType: 'agent'
  }
];

export const SKILLS_DATA: Skill[] = [
  // Programming
  { name: 'C', level: 85, iconName: 'Code', category: 'Programming', description: 'Systems programming, memory management, low-level data structures.', color: '#00f0ff' },
  { name: 'C++', level: 90, iconName: 'Cpu', category: 'Programming', description: 'OOP, STL, competitive programming, low-latency algorithms.', color: '#3b82f6', popular: true },
  { name: 'Java', level: 85, iconName: 'Coffee', category: 'Programming', description: 'Enterprise backend, multithreading, collections framework, DSA.', color: '#f97316' },
  { name: 'Python', level: 92, iconName: 'Terminal', category: 'Programming', description: 'AI/ML pipelines, PyTorch, data analysis, automation scripts.', color: '#38bdf8', popular: true },
  { name: 'JavaScript', level: 92, iconName: 'FileCode', category: 'Programming', description: 'ES6+, async/await, DOM manipulation, event-driven web architecture.', color: '#facc15' },
  { name: 'TypeScript', level: 90, iconName: 'ShieldCheck', category: 'Programming', description: 'Type-safe frontend & backend architectures, generics, strict interfaces.', color: '#2563eb', popular: true },

  // Web Development
  { name: 'HTML5 & CSS3', level: 95, iconName: 'Layout', category: 'Web Development', description: 'Semantic markup, modern grid/flexbox, accessibility, keyframe animations.', color: '#ea580c' },
  { name: 'React.js', level: 92, iconName: 'Atom', category: 'Web Development', description: 'Custom hooks, state management, virtual DOM optimizations, component patterns.', color: '#06b6d4', popular: true },
  { name: 'Tailwind CSS', level: 95, iconName: 'Palette', category: 'Web Development', description: 'Responsive utility design, glassmorphism, custom design systems, animations.', color: '#38bdf8', popular: true },
  { name: 'Node.js & Express', level: 88, iconName: 'Server', category: 'Web Development', description: 'RESTful APIs, routing middleware, JWT auth, server-side processing.', color: '#22c55e' },
  { name: 'REST APIs', level: 90, iconName: 'Globe', category: 'Web Development', description: 'API architecture, JSON contracts, rate limiting, third-party integrations.', color: '#a855f7' },

  // AI / ML
  { name: 'Generative AI', level: 90, iconName: 'Sparkles', category: 'AI / ML', description: 'LLMs, prompt engineering, RAG architecture, function calling, multimodal prompts.', color: '#a855f7', popular: true },
  { name: 'Machine Learning', level: 84, iconName: 'BrainCircuit', category: 'AI / ML', description: 'Supervised/unsupervised learning, scikit-learn, classification & regression models.', color: '#ec4899' },
  { name: 'AI Agents & Orchestration', level: 88, iconName: 'Bot', category: 'AI / ML', description: 'Autonomous agent loops, tool-calling pipelines, structured decision trees.', color: '#00f0ff', popular: true },
  { name: 'Google Cloud AI & Gemini', level: 90, iconName: 'CloudLightning', category: 'AI / ML', description: 'Gemini SDK, Vertex AI basics, API integration, streaming responses.', color: '#4285f4', popular: true },

  // Tools
  { name: 'Git & GitHub', level: 92, iconName: 'GitBranch', category: 'Tools', description: 'Version control, branching strategies, PR workflows, GitHub Actions CI/CD.', color: '#f05032', popular: true },
  { name: 'VS Code', level: 95, iconName: 'Laptop', category: 'Tools', description: 'Advanced productivity setup, debugging, extensions, remote dev containers.', color: '#007acc' },
  { name: 'Figma', level: 85, iconName: 'Figma', category: 'Tools', description: 'UI/UX wireframing, high-fidelity interactive prototyping, component design.', color: '#f24e1e' },
  { name: 'Google Cloud Platform', level: 82, iconName: 'Cloud', category: 'Tools', description: 'Cloud Run deployment, IAM setup, Firestore storage, Cloud Build.', color: '#ea4335' }
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-btech',
    period: '2025 - 2029 (Present)',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Undergraduate Program',
    location: 'West Bengal, India',
    category: 'Education',
    description: 'Pursuing comprehensive B.Tech coursework focusing on Data Structures, Algorithms, Operating Systems, Computer Networks, Database Management Systems, Software Engineering, and Artificial Intelligence.',
    highlights: [
      'Strong academic standing with deep focus on algorithmic efficiency and problem solving',
      'Active leadership in technical coding club & open-source student initiatives',
      'Built multiple full-stack projects combining theoretical CS fundamentals with modern AI frameworks'
    ],
    icon: 'GraduationCap',
    badge: 'Degree Pursuit'
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-gcp-ai',
    title: 'Google Cloud Computing & AI Fundamentals',
    issuer: 'Google Cloud',
    date: '2024',
    credentialId: 'GCP-AI-883921',
    verifyUrl: 'https://cloud.google.com',
    badgeIcon: 'Cloud',
    skillsCovered: ['Google Cloud Platform', 'Vertex AI', 'Cloud Run', 'IAM', 'Cloud Storage'],
    gradient: 'from-blue-600 via-cyan-500 to-teal-400'
  },
  {
    id: 'cert-oracle-genai',
    title: 'Oracle Certified Generative AI Professional',
    issuer: 'Oracle Corporation',
    date: '2024',
    credentialId: 'OCI-GENAI-994102',
    verifyUrl: 'https://oracle.com',
    badgeIcon: 'Sparkles',
    skillsCovered: ['Generative AI', 'Large Language Models', 'Fine-Tuning', 'Prompt Engineering'],
    gradient: 'from-amber-500 via-red-500 to-purple-600'
  },
  {
    id: 'cert-google-ux',
    title: 'Google UI/UX Design Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2023 - 2024',
    credentialId: 'GGL-UX-772183',
    verifyUrl: 'https://coursera.org',
    badgeIcon: 'Palette',
    skillsCovered: ['Figma Prototyping', 'User Research', 'Wireframing', 'Design Systems', 'Usability Testing'],
    gradient: 'from-emerald-400 via-cyan-500 to-blue-600'
  },
  {
    id: 'cert-ai-agents',
    title: 'AI Agents & Multi-Agent Systems Certification',
    issuer: 'DeepLearning.AI / Specialized Training',
    date: '2025',
    credentialId: 'AGENTS-INT-55201',
    verifyUrl: 'https://deeplearning.ai',
    badgeIcon: 'Bot',
    skillsCovered: ['Autonomous Agents', 'LangChain', 'Tool Calling', 'Agentic Workflow Design'],
    gradient: 'from-purple-600 via-indigo-500 to-cyan-400'
  },
  {
    id: 'cert-dsa-mastery',
    title: 'Data Structures & Algorithms Advanced Specialization',
    issuer: 'Computer Science Department',
    date: '2023',
    credentialId: 'DSA-MASTERY-10492',
    verifyUrl: 'https://github.com/shibamhait',
    badgeIcon: 'Cpu',
    skillsCovered: ['Dynamic Programming', 'Graph Theory', 'Tree Algorithms', 'Time Complexity Optimization'],
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700'
  }
];

export const ACHIEVEMENTS_METRICS: AchievementMetric[] = [
  {
    id: 'm-projects',
    label: 'Projects Built',
    value: 20,
    suffix: '+',
    icon: 'FolderGit2',
    color: '#00f0ff',
    description: 'Full-stack AI applications, web tools & desktop utilities'
  },
  {
    id: 'm-certifications',
    label: 'Certifications Earned',
    value: 8,
    suffix: '+',
    icon: 'Award',
    color: '#a855f7',
    description: 'Cloud, AI/ML, UI/UX, and Algorithmic specializations'
  },
  {
    id: 'm-tech',
    label: 'Technologies & Frameworks',
    value: 15,
    suffix: '+',
    icon: 'Layers',
    color: '#3b82f6',
    description: 'Languages, frontend libraries, backend databases & AI tools'
  },
  {
    id: 'm-github',
    label: 'GitHub Repositories',
    value: 35,
    suffix: '+',
    icon: 'GitPullRequest',
    color: '#38bdf8',
    description: 'Open-source codebases, utilities & competitive solutions'
  },
  {
    id: 'm-hackathons',
    label: 'Hackathons Participated',
    value: 6,
    suffix: '+',
    icon: 'Flame',
    color: '#f97316',
    description: 'Collaborative rapid software prototyping challenges'
  },
  {
    id: 'm-hours',
    label: 'Coding & Learning Hours',
    value: 1500,
    suffix: '+',
    icon: 'Clock',
    color: '#22c55e',
    description: 'Dedicated focus on algorithms, system design & AI'
  }
];

export const GITHUB_STATS: GithubStat = {
  repos: 38,
  stars: 142,
  commitsThisYear: 1240,
  contributions: 890,
  topLanguages: [
    { name: 'TypeScript / JS', percentage: 42, color: '#2563eb' },
    { name: 'C++ / C', percentage: 28, color: '#00f0ff' },
    { name: 'Python', percentage: 18, color: '#38bdf8' },
    { name: 'Java & Others', percentage: 12, color: '#f97316' }
  ]
};
