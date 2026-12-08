export type ProjectIcon = "web" | "api" | "terminal" | "palette";

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  overview: string;
  features: string[];
  tags: string[];
  icon: ProjectIcon;
  featured: boolean;
  codeUrl: string;
  demoUrl?: string;
  previewImage?: string;
  specs: {
    year: string;
    status: string;
    category: string;
    license: string;
  };
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  lead: string;
  date: string;
  dateFormatted: string;
  readTime: string;
  tags: string[];
}

export interface Post {
  meta: PostMeta;
  content: string;
}

export type ActionResponse =
  | { success: true; message: string }
  | {
      success: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

export interface Profile {
  name: string;
  handle: string;
  role: string;
  summary: string;
  email: string;
  portraitUrl: string;
  socials: { label: string; url: string }[];
  stack: { name: string; dot: "emerald" | "cyan" }[];
}
