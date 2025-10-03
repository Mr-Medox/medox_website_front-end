export interface Contact {
  id: number;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  priority: 'low' | 'medium' | 'high';
  source: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  assigned_to?: {
    id: number;
    name: string;
    email: string;
  };
  created_at: string;
  updated_at: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

export interface ContactFilters {
  status?: string;
  priority?: string;
  source?: string;
  assigned_to?: number;
  date_from?: string;
  date_to?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface ContactStats {
  total: number;
  new: number;
  read: number;
  replied: number;
  closed: number;
  this_month: number;
  this_week: number;
}

export interface ContactFormValidation {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
  general?: string;
}
