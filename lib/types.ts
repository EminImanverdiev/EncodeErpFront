// Auth & User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  companyId: string;
  role: 'admin' | 'manager' | 'user';
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  subdomain: string;
  email: string;
  phone?: string;
  website?: string;
  industry?: string;
  employees: number;
  subscriptionTier: 'free' | 'standard' | 'custom';
  maxUsers: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  company: Company;
  token: string;
  refreshToken: string;
}

// Contact & Company Management
export interface Contact {
  id: string;
  companyId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position?: string;
  company?: string;
  address?: string;
  city?: string;
  country?: string;
  notes?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ContactCompany {
  id: string;
  companyId: string;
  name: string;
  website?: string;
  email?: string;
  phone?: string;
  industry?: string;
  employees?: number;
  address?: string;
  city?: string;
  country?: string;
  notes?: string;
  status: 'prospect' | 'customer' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

// Sales Pipeline
export interface Opportunity {
  id: string;
  companyId: string;
  name: string;
  description?: string;
  contactId: string;
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  amount: number;
  currency: string;
  probability: number;
  expectedCloseDate: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  id: string;
  companyId: string;
  type: 'call' | 'email' | 'meeting' | 'task' | 'note';
  title: string;
  description?: string;
  contactId?: string;
  opportunityId?: string;
  dueDate?: string;
  completed: boolean;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
}

// Invoicing & Payments
export interface Invoice {
  id: string;
  companyId: string;
  invoiceNumber: string;
  contactId: string;
  amount: number;
  currency: string;
  taxAmount?: number;
  discountAmount?: number;
  issueDate: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';
  items: InvoiceItem[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Subscription & Pricing
export interface PricingPlan {
  id: string;
  name: 'free' | 'standard' | 'custom';
  displayName: string;
  price: number;
  currency: string;
  billingPeriod: 'monthly' | 'annually';
  maxUsers: number;
  features: string[];
  description: string;
}

export interface Subscription {
  id: string;
  companyId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate?: string;
  nextBillingDate?: string;
  autoRenew: boolean;
  createdAt: string;
  updatedAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalContacts: number;
  totalOpportunities: number;
  totalRevenue: number;
  totalInvoices: number;
  pendingInvoices: number;
  completedTasks: number;
  upcomingActivities: number;
}
