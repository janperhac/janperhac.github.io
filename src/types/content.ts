export interface Bio {
    name: string;
    avatar: string;
    shortBio?: string;
    institution?: string;
}

export interface CVItem {
  institution: string;
  period: string;
  description: string;
}

export interface EducationItem extends CVItem {
  degree: string;
  thesis?: string;
}

export interface ExperienceItem extends CVItem {
  role: string;
}

export interface CV {
  name: string;
  title: string;
  interests?: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export interface BasePage {
  title: string;
  description?: string;
  tags: string[];
}

export interface Blog extends BasePage {
  date: string;
  author?: string;
}

export interface Project extends BasePage {
  category: "principal-investigator" | "international" | "domestic";
  role: string;
  grant: string;
  period: string;
  startYear: number;
  current: boolean;
  external_url?: string;
}

export interface Publication extends BasePage {
  date?: string;
  author?: string;
  journal?: string;
  type: "journal" | "conference" | "preprint";
  abstract?: string;
  citationCount?: number;
  external_url?: string;
}

export interface Talk extends BasePage {
  date: string;
  event?: string;
  venue?: string;
  invited: boolean;
  time?: string;
  format: string;
  author?: string;
  abstract?: string;
  links: { label: string; url: string }[];
  external_url?: string;
}

export interface Teaching extends BasePage {
  institution?: string;
  external_url?: string;
  roles: string[];
  active: boolean;
  periods: string[];
}