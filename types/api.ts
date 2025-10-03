import { Blog } from './blog';
import { Portfolio } from './portfolio';
import { Contact } from './contact';
import { AdminUser, AdminDashboardStats } from './admin';

export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

export interface SearchParams {
  search?: string;
}

export interface FilterParams {
  category?: string;
  industry?: string;
  featured?: boolean;
  status?: string;
  priority?: string;
}

// Blog API types
export interface BlogListResponse extends ApiResponse<Blog[]> {}
export interface BlogDetailResponse extends ApiResponse<Blog> {}
export interface BlogCategoriesResponse extends ApiResponse<string[]> {}

// Portfolio API types
export interface PortfolioListResponse extends ApiResponse<Portfolio[]> {}
export interface PortfolioDetailResponse extends ApiResponse<Portfolio> {}
export interface PortfolioCategoriesResponse extends ApiResponse<string[]> {}
export interface PortfolioIndustriesResponse extends ApiResponse<string[]> {}

// Contact API types
export interface ContactCreateResponse extends ApiResponse<{
  id: number;
  name: string;
  email: string;
}> {}
export interface ContactListResponse extends ApiResponse<Contact[]> {}
export interface ContactDetailResponse extends ApiResponse<Contact> {}
export interface ContactStatsResponse extends ApiResponse<AdminDashboardStats['contacts']> {}

// Testimonial API types
export interface TestimonialListResponse extends ApiResponse<import('./portfolio').Testimonial[]> {}

// Admin API types
export interface AdminLoginResponse extends ApiResponse<{
  user: AdminUser;
  token: string;
}> {}
export interface AdminProfileResponse extends ApiResponse<AdminUser> {}
export interface AdminDashboardResponse extends ApiResponse<AdminDashboardStats> {}

// Health check
export interface HealthCheckResponse extends ApiResponse<{
  status: string;
  timestamp: string;
  version: string;
}> {}

// Generic CRUD operations
export interface CreateRequest<T> {
  data: Omit<T, 'id' | 'created_at' | 'updated_at'>;
}

export interface UpdateRequest<T> {
  id: number;
  data: Partial<Omit<T, 'id' | 'created_at' | 'updated_at'>>;
}

export interface DeleteRequest {
  id: number;
}

export interface BulkDeleteRequest {
  ids: number[];
}

// File upload
export interface FileUploadResponse extends ApiResponse<{
  filename: string;
  original_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  file_type: string;
  url: string;
}> {}

// Analytics
export interface AnalyticsEvent {
  event: string;
  category?: string;
  properties?: Record<string, any>;
}

export interface PageViewEvent {
  page_type: 'home' | 'blog' | 'portfolio' | 'contact' | 'about' | 'services';
  page_id?: number;
  page_url: string;
  page_title?: string;
  time_on_page?: number;
}

// Site settings
export interface SiteSetting {
  id: number;
  key: string;
  value: string;
  type: 'text' | 'textarea' | 'image' | 'boolean' | 'json' | 'number';
  category?: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface SiteSettingsResponse extends ApiResponse<SiteSetting[]> {}

// Newsletter
export interface NewsletterSubscriber {
  id: number;
  email: string;
  name?: string;
  status: 'active' | 'unsubscribed' | 'bounced';
  source: string;
  subscribed_at: string;
  unsubscribed_at?: string;
  last_email_sent?: string;
  created_at: string;
  updated_at: string;
}

export interface NewsletterResponse extends ApiResponse<NewsletterSubscriber[]> {}
