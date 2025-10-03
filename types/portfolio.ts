export interface Portfolio {
  id: number;
  title: string;
  slug: string;
  description: string;
  content?: string;
  featured_image: string;
  gallery: string[];
  category: string;
  industry?: string;
  technologies: string[];
  features: string[];
  live_url?: string;
  github_url?: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  views: number;
  project_duration?: string;
  project_budget?: string;
  client_name?: string;
  results?: string;
  challenge?: string;
  solution?: string;
  impact?: string;
  seo_title?: string;
  seo_description?: string;
  author: {
    id: number;
    name: string;
    avatar?: string;
  };
  testimonials?: Testimonial[];
  created_at: string;
  updated_at: string;
}

export interface PortfolioFormData {
  title: string;
  slug?: string;
  description: string;
  content?: string;
  featured_image: string;
  gallery: string[];
  category: string;
  industry?: string;
  technologies: string[];
  features: string[];
  live_url?: string;
  github_url?: string;
  featured: boolean;
  published: boolean;
  sort_order?: number;
  project_duration?: string;
  project_budget?: string;
  client_name?: string;
  results?: string;
  challenge?: string;
  solution?: string;
  impact?: string;
  seo_title?: string;
  seo_description?: string;
  author_id: number;
}

export interface PortfolioFilters {
  category?: string;
  industry?: string;
  featured?: boolean;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface PortfolioCategory {
  name: string;
  count: number;
}

export interface PortfolioIndustry {
  name: string;
  count: number;
}

export interface PortfolioStats {
  total: number;
  published: number;
  featured: number;
  views: number;
  categories: PortfolioCategory[];
  industries: PortfolioIndustry[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  project?: string;
  project_id?: number;
  image?: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  verified: boolean;
  portfolio?: {
    id: number;
    title: string;
    slug: string;
  };
  created_at: string;
  updated_at: string;
}
