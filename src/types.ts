export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'AI / ML' | 'Frontend' | 'Tools';
  tags: string[];
  iconName: 'leaf' | 'music' | 'scan' | 'code' | 'play' | 'rocket';
  accentColor: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  metrics?: string;
  keyFeatures: string[];
}

export interface Principle {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'monitor' | 'zap' | 'palette' | 'heart';
  description: string;
  deepDive: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  techStack: string[];
  badgeColor?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  date: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  sublabel: string;
  iconName: 'users' | 'globe' | 'rocket';
}
