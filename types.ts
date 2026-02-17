
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  color: string;
}

export interface Skill {
  name: string;
  percentage: number;
  icon: string;
}

export type Theme = 'light' | 'dark';
