export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'super_admin';
  avatar?: string;
  last_login?: string;
  created_at: string;
}

export interface AdminLoginCredentials {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AdminUser;
    token: string;
  };
}

export interface AdminDashboardStats {
  blogs: {
    total: number;
    published: number;
    drafts: number;
  };
  portfolios: {
    total: number;
    published: number;
    featured: number;
  };
  contacts: {
    total: number;
    new: number;
    this_month: number;
  };
  testimonials: {
    total: number;
    published: number;
    featured: number;
  };
}

export interface AdminTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, item: any) => React.ReactNode;
}

export interface AdminTableAction {
  label: string;
  action: (item: any) => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  icon?: string;
  condition?: (item: any) => boolean;
}

export interface AdminPagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface AdminTableProps {
  data: any[];
  columns: AdminTableColumn[];
  actions?: AdminTableAction[];
  pagination?: AdminPagination;
  loading?: boolean;
  onPageChange?: (page: number) => void;
  onSort?: (column: string, direction: 'asc' | 'desc') => void;
  onSearch?: (query: string) => void;
}

export interface AdminFormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'file' | 'date';
  required?: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}

export interface AdminFormProps {
  fields: AdminFormField[];
  initialData?: Record<string, any>;
  onSubmit: (data: Record<string, any>) => void;
  loading?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
}

export interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
}

export interface AdminNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface AdminContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  login: (credentials: AdminLoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  notifications: AdminNotification[];
  addNotification: (notification: Omit<AdminNotification, 'id'>) => void;
  removeNotification: (id: string) => void;
}
