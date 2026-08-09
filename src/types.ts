export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription?: string;
  category: 'AI Apps' | 'Full Stack' | 'Web & Games' | 'Mobile & Cloud';
  tags: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  image: string;
  featured?: boolean;
  threeDType?: 'neural' | 'voice' | 'audio' | 'arcade' | 'agent';
}

export interface Skill {
  name: string;
  level: number; // 1-100
  iconName: string;
  category: 'Programming' | 'Web Development' | 'AI / ML' | 'Tools';
  description: string;
  color: string;
  popular?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  category: 'Education' | 'AI Focus' | 'Certification' | 'Project Milestones';
  description: string;
  highlights: string[];
  icon: string;
  badge: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  badgeIcon: string;
  skillsCovered: string[];
  gradient: string;
}

export interface AchievementMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
  color: string;
  description: string;
}

export interface GithubStat {
  repos: number;
  stars: number;
  commitsThisYear: number;
  contributions: number;
  topLanguages: { name: string; percentage: number; color: string }[];
}
