import { 
  User, Company, AuthResponse, Contact, ContactCompany, 
  Opportunity, Activity, Invoice, ApiResponse, PaginatedResponse,
  DashboardStats, Subscription, PricingPlan
} from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.encode.com';

class ApiService {
  private headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  private getAuthToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  }

  private getHeaders(): Record<string, string> {
    const token = this.getAuthToken();
    return {
      ...this.headers,
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        const error = await response.json();
        return {
          success: false,
          error: error.message || 'An error occurred',
        };
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  // Auth endpoints
  async signIn(email: string, password: string): Promise<ApiResponse<AuthResponse>> {
    return this.request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signUp(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    companyName: string
  ): Promise<ApiResponse<AuthResponse>> {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, firstName, lastName, companyName }),
    });
  }

  async signOut(): Promise<ApiResponse<null>> {
    return this.request('/auth/signout', { method: 'POST' });
  }

  async refreshToken(): Promise<ApiResponse<AuthResponse>> {
    return this.request('/auth/refresh', { method: 'POST' });
  }

  // User endpoints
  async getProfile(): Promise<ApiResponse<User>> {
    return this.request('/users/profile');
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getCompany(): Promise<ApiResponse<Company>> {
    return this.request('/company');
  }

  async updateCompany(data: Partial<Company>): Promise<ApiResponse<Company>> {
    return this.request('/company', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Contacts endpoints
  async getContacts(page = 1, pageSize = 20, search?: string): Promise<ApiResponse<PaginatedResponse<Contact>>> {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    if (search) params.append('search', search);
    return this.request(`/contacts?${params}`);
  }

  async getContact(id: string): Promise<ApiResponse<Contact>> {
    return this.request(`/contacts/${id}`);
  }

  async createContact(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Contact>> {
    return this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateContact(id: string, data: Partial<Contact>): Promise<ApiResponse<Contact>> {
    return this.request(`/contacts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteContact(id: string): Promise<ApiResponse<null>> {
    return this.request(`/contacts/${id}`, { method: 'DELETE' });
  }

  // Companies endpoints
  async getContactCompanies(page = 1, pageSize = 20): Promise<ApiResponse<PaginatedResponse<ContactCompany>>> {
    return this.request(`/companies?page=${page}&pageSize=${pageSize}`);
  }

  async getContactCompany(id: string): Promise<ApiResponse<ContactCompany>> {
    return this.request(`/companies/${id}`);
  }

  async createContactCompany(data: Omit<ContactCompany, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<ContactCompany>> {
    return this.request('/companies', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateContactCompany(id: string, data: Partial<ContactCompany>): Promise<ApiResponse<ContactCompany>> {
    return this.request(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteContactCompany(id: string): Promise<ApiResponse<null>> {
    return this.request(`/companies/${id}`, { method: 'DELETE' });
  }

  // Opportunities endpoints
  async getOpportunities(page = 1, pageSize = 20): Promise<ApiResponse<PaginatedResponse<Opportunity>>> {
    return this.request(`/opportunities?page=${page}&pageSize=${pageSize}`);
  }

  async getOpportunity(id: string): Promise<ApiResponse<Opportunity>> {
    return this.request(`/opportunities/${id}`);
  }

  async createOpportunity(data: Omit<Opportunity, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Opportunity>> {
    return this.request('/opportunities', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateOpportunity(id: string, data: Partial<Opportunity>): Promise<ApiResponse<Opportunity>> {
    return this.request(`/opportunities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteOpportunity(id: string): Promise<ApiResponse<null>> {
    return this.request(`/opportunities/${id}`, { method: 'DELETE' });
  }

  // Activities endpoints
  async getActivities(page = 1, pageSize = 20): Promise<ApiResponse<PaginatedResponse<Activity>>> {
    return this.request(`/activities?page=${page}&pageSize=${pageSize}`);
  }

  async getActivity(id: string): Promise<ApiResponse<Activity>> {
    return this.request(`/activities/${id}`);
  }

  async createActivity(data: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Activity>> {
    return this.request('/activities', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateActivity(id: string, data: Partial<Activity>): Promise<ApiResponse<Activity>> {
    return this.request(`/activities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteActivity(id: string): Promise<ApiResponse<null>> {
    return this.request(`/activities/${id}`, { method: 'DELETE' });
  }

  // Invoices endpoints
  async getInvoices(page = 1, pageSize = 20): Promise<ApiResponse<PaginatedResponse<Invoice>>> {
    return this.request(`/invoices?page=${page}&pageSize=${pageSize}`);
  }

  async getInvoice(id: string): Promise<ApiResponse<Invoice>> {
    return this.request(`/invoices/${id}`);
  }

  async createInvoice(data: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Invoice>> {
    return this.request('/invoices', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateInvoice(id: string, data: Partial<Invoice>): Promise<ApiResponse<Invoice>> {
    return this.request(`/invoices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteInvoice(id: string): Promise<ApiResponse<null>> {
    return this.request(`/invoices/${id}`, { method: 'DELETE' });
  }

  async sendInvoice(id: string): Promise<ApiResponse<null>> {
    return this.request(`/invoices/${id}/send`, { method: 'POST' });
  }

  // Dashboard endpoints
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return this.request('/dashboard/stats');
  }

  // Pricing endpoints
  async getPricingPlans(): Promise<ApiResponse<PricingPlan[]>> {
    return this.request('/pricing/plans');
  }

  async subscribe(planId: string): Promise<ApiResponse<Subscription>> {
    return this.request('/subscriptions', {
      method: 'POST',
      body: JSON.stringify({ planId }),
    });
  }
}

export const api = new ApiService();
