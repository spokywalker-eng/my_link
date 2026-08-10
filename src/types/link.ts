export type LinkCategory = "project" | "dev" | "social" | "contact";

export interface LinkItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  category: LinkCategory | string;
  actionText: string;
  isExternal: boolean;
  badge: string | null;
  displayOrder: number;
}

export interface ProfileInfo {
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  email: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}
