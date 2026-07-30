export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  summary: string | null;
  avatar_url: string | null;
  resume_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  website_url: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  available_for_hire: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string | null;
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  status: "draft" | "published";
  sort_order: number;
  created_at: string;
  updated_at: string;
  project_images?: ProjectImage[];
}

export interface ProjectImage {
  id: string;
  project_id: string;
  url: string;
  alt: string;
  sort_order: number;
  created_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string;
  proficiency: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  description: string | null;
  start_date: string;
  end_date: string | null;
  current: boolean;
  location: string | null;
  company_url: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  description: string | null;
  start_date: string;
  end_date: string | null;
  gpa: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string | null;
  issue_date: string;
  expiry_date: string | null;
  credential_url: string | null;
  credential_id: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  tags: string[];
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  avatar_url: string | null;
  content: string;
  rating: number;
  featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  read: boolean;
  created_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Omit<Profile, "id" | "created_at" | "updated_at">; Update: Partial<Profile> };
      projects: { Row: Project; Insert: Omit<Project, "id" | "created_at" | "updated_at">; Update: Partial<Project> };
      project_images: { Row: ProjectImage; Insert: Omit<ProjectImage, "id" | "created_at">; Update: Partial<ProjectImage> };
      skills: { Row: Skill; Insert: Omit<Skill, "id" | "created_at" | "updated_at">; Update: Partial<Skill> };
      experiences: { Row: Experience; Insert: Omit<Experience, "id" | "created_at" | "updated_at">; Update: Partial<Experience> };
      education: { Row: Education; Insert: Omit<Education, "id" | "created_at" | "updated_at">; Update: Partial<Education> };
      certifications: { Row: Certification; Insert: Omit<Certification, "id" | "created_at" | "updated_at">; Update: Partial<Certification> };
      blog_posts: { Row: BlogPost; Insert: Omit<BlogPost, "id" | "created_at" | "updated_at">; Update: Partial<BlogPost> };
      testimonials: { Row: Testimonial; Insert: Omit<Testimonial, "id" | "created_at" | "updated_at">; Update: Partial<Testimonial> };
      contact_messages: { Row: ContactMessage; Insert: Omit<ContactMessage, "id" | "created_at" | "read">; Update: Partial<ContactMessage> };
      site_settings: { Row: SiteSetting; Insert: Omit<SiteSetting, "id" | "created_at" | "updated_at">; Update: Partial<SiteSetting> };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
