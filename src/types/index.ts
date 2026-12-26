
export type PageName =
  | 'home'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'about'
  | 'contact';

export interface Skill {
  name: string;
  description: string;
  icon: string;
  iconColor: string;
  hoverColor: string;
}

export interface Project {
  name: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Experience {
  period: string;
  category: string;
  title: string;
  organization: string;
  points: string[];
  technologies: string[];
}