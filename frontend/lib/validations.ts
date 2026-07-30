import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters").optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  content: z.string().optional(),
  tech_stack: z.array(z.string()).optional(),
  live_url: z.string().url().optional().or(z.literal("")),
  github_url: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().optional(),
  status: z.enum(["draft", "published"]).optional(),
  sort_order: z.number().optional(),
});

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  proficiency: z.number().min(0).max(100),
  sort_order: z.number().optional(),
});

export const experienceSchema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  description: z.string().optional(),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().optional(),
  current: z.boolean().optional(),
  location: z.string().optional(),
  company_url: z.string().optional(),
  sort_order: z.number().optional(),
});

export const educationSchema = z.object({
  institution: z.string().min(1, "Institution is required"),
  degree: z.string().min(1, "Degree is required"),
  field: z.string().optional(),
  description: z.string().optional(),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().optional(),
  gpa: z.string().optional(),
  sort_order: z.number().optional(),
});

export const certificationSchema = z.object({
  title: z.string().min(1, "Title is required"),
  issuer: z.string().min(1, "Issuer is required"),
  description: z.string().optional(),
  issue_date: z.string().min(1, "Issue date is required"),
  expiry_date: z.string().optional(),
  credential_url: z.string().optional(),
  credential_id: z.string().optional(),
  sort_order: z.number().optional(),
});

export const blogPostSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().min(2, "Slug is required"),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  cover_image: z.string().optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const testimonialSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().optional(),
  company: z.string().optional(),
  content: z.string().min(10, "Content must be at least 10 characters"),
  rating: z.number().min(1).max(5),
  featured: z.boolean().optional(),
  sort_order: z.number().optional(),
  avatar_url: z.string().optional(),
});

export const profileSchema = z.object({
  full_name: z.string().min(1, "Name is required"),
  headline: z.string().min(1, "Headline is required"),
  summary: z.string().optional(),
  avatar_url: z.string().optional(),
  resume_url: z.string().optional(),
  github_url: z.string().optional(),
  linkedin_url: z.string().optional(),
  twitter_url: z.string().optional(),
  website_url: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  location: z.string().optional(),
  available_for_hire: z.boolean().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;
export type SkillFormData = z.infer<typeof skillSchema>;
export type ExperienceFormData = z.infer<typeof experienceSchema>;
export type EducationFormData = z.infer<typeof educationSchema>;
export type CertificationFormData = z.infer<typeof certificationSchema>;
export type BlogPostFormData = z.infer<typeof blogPostSchema>;
export type TestimonialFormData = z.infer<typeof testimonialSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
