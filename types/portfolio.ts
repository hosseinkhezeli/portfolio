interface Image  {
  url: string,
  alt:string
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  tech: string[];
  year: number;
  links: {
    live?: string;
    github?: string;
  };
  images: Image[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end?: string;
  bullets: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Tooling';
  image: {
    url: string;
    alt: string;
  };
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  gpa: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}