export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  meta_title?: string;
  meta_description?: string;
  published: boolean;
  featured: boolean;
  category: string;
  tags: string[];
  read_time: number;
  views: number;
  seo_score: number;
  author: {
    id: number;
    name: string;
    avatar?: string;
  };
  created_at: string;
  updated_at: string;
}

export interface BlogFormData {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  featured_image?: string;
  meta_title?: string;
  meta_description?: string;
  published: boolean;
  featured: boolean;
  category: string;
  tags: string[];
  read_time?: number;
  seo_score?: number;
  author_id: number;
}

export interface BlogFilters {
  category?: string;
  featured?: boolean;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface BlogCategory {
  name: string;
  count: number;
}

export interface BlogStats {
  total: number;
  published: number;
  drafts: number;
  featured: number;
  views: number;
  categories: BlogCategory[];
}
