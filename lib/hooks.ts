import { useState, useCallback, useEffect } from 'react';
import { api } from './api';
import { 
  User, Company, AuthResponse, Contact, ContactCompany,
  Opportunity, Activity, Invoice, PaginatedResponse, DashboardStats
} from './types';

// Auth hooks
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    const response = await api.signIn(email, password);
    if (response.success && response.data) {
      setUser(response.data.user);
      setCompany(response.data.company);
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    } else {
      setError(response.error || 'Sign in failed');
    }
    setLoading(false);
    return response;
  }, []);

  const signUp = useCallback(async (email: string, password: string, firstName: string, lastName: string, companyName: string) => {
    setLoading(true);
    setError(null);
    const response = await api.signUp(email, password, firstName, lastName, companyName);
    if (response.success && response.data) {
      setUser(response.data.user);
      setCompany(response.data.company);
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    } else {
      setError(response.error || 'Sign up failed');
    }
    setLoading(false);
    return response;
  }, []);

  const signOut = useCallback(async () => {
    setLoading(true);
    await api.signOut();
    setUser(null);
    setCompany(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    setLoading(false);
  }, []);

  const getProfile = useCallback(async () => {
    setLoading(true);
    const response = await api.getProfile();
    if (response.success && response.data) {
      setUser(response.data);
    } else {
      setError(response.error || 'Failed to load profile');
    }
    setLoading(false);
    return response;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      getProfile();
    } else {
      setLoading(false);
    }
  }, [getProfile]);

  return { user, company, loading, error, signIn, signUp, signOut, getProfile };
}

// Contacts hooks
export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20, total: 0, hasMore: false });

  const getContacts = useCallback(async (page = 1, pageSize = 20, search?: string) => {
    setLoading(true);
    const response = await api.getContacts(page, pageSize, search);
    if (response.success && response.data) {
      setContacts(response.data.data);
      setPagination({ page: response.data.page, pageSize: response.data.pageSize, total: response.data.total, hasMore: response.data.hasMore });
    } else {
      setError(response.error || 'Failed to load contacts');
    }
    setLoading(false);
    return response;
  }, []);

  const createContact = useCallback(async (data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    const response = await api.createContact(data);
    if (response.success && response.data) {
      setContacts([...contacts, response.data]);
    } else {
      setError(response.error || 'Failed to create contact');
    }
    setLoading(false);
    return response;
  }, [contacts]);

  const updateContact = useCallback(async (id: string, data: Partial<Contact>) => {
    setLoading(true);
    const response = await api.updateContact(id, data);
    if (response.success && response.data) {
      setContacts(contacts.map(c => c.id === id ? response.data! : c));
    } else {
      setError(response.error || 'Failed to update contact');
    }
    setLoading(false);
    return response;
  }, [contacts]);

  const deleteContact = useCallback(async (id: string) => {
    setLoading(true);
    const response = await api.deleteContact(id);
    if (response.success) {
      setContacts(contacts.filter(c => c.id !== id));
    } else {
      setError(response.error || 'Failed to delete contact');
    }
    setLoading(false);
    return response;
  }, [contacts]);

  return { contacts, loading, error, pagination, getContacts, createContact, updateContact, deleteContact };
}

// Opportunities hooks
export function useOpportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20, total: 0, hasMore: false });

  const getOpportunities = useCallback(async (page = 1, pageSize = 20) => {
    setLoading(true);
    const response = await api.getOpportunities(page, pageSize);
    if (response.success && response.data) {
      setOpportunities(response.data.data);
      setPagination({ page: response.data.page, pageSize: response.data.pageSize, total: response.data.total, hasMore: response.data.hasMore });
    } else {
      setError(response.error || 'Failed to load opportunities');
    }
    setLoading(false);
    return response;
  }, []);

  const createOpportunity = useCallback(async (data: Omit<Opportunity, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    const response = await api.createOpportunity(data);
    if (response.success && response.data) {
      setOpportunities([...opportunities, response.data]);
    } else {
      setError(response.error || 'Failed to create opportunity');
    }
    setLoading(false);
    return response;
  }, [opportunities]);

  const updateOpportunity = useCallback(async (id: string, data: Partial<Opportunity>) => {
    setLoading(true);
    const response = await api.updateOpportunity(id, data);
    if (response.success && response.data) {
      setOpportunities(opportunities.map(o => o.id === id ? response.data! : o));
    } else {
      setError(response.error || 'Failed to update opportunity');
    }
    setLoading(false);
    return response;
  }, [opportunities]);

  const deleteOpportunity = useCallback(async (id: string) => {
    setLoading(true);
    const response = await api.deleteOpportunity(id);
    if (response.success) {
      setOpportunities(opportunities.filter(o => o.id !== id));
    } else {
      setError(response.error || 'Failed to delete opportunity');
    }
    setLoading(false);
    return response;
  }, [opportunities]);

  return { opportunities, loading, error, pagination, getOpportunities, createOpportunity, updateOpportunity, deleteOpportunity };
}

// Invoices hooks
export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 20, total: 0, hasMore: false });

  const getInvoices = useCallback(async (page = 1, pageSize = 20) => {
    setLoading(true);
    const response = await api.getInvoices(page, pageSize);
    if (response.success && response.data) {
      setInvoices(response.data.data);
      setPagination({ page: response.data.page, pageSize: response.data.pageSize, total: response.data.total, hasMore: response.data.hasMore });
    } else {
      setError(response.error || 'Failed to load invoices');
    }
    setLoading(false);
    return response;
  }, []);

  const createInvoice = useCallback(async (data: Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    const response = await api.createInvoice(data);
    if (response.success && response.data) {
      setInvoices([...invoices, response.data]);
    } else {
      setError(response.error || 'Failed to create invoice');
    }
    setLoading(false);
    return response;
  }, [invoices]);

  const updateInvoice = useCallback(async (id: string, data: Partial<Invoice>) => {
    setLoading(true);
    const response = await api.updateInvoice(id, data);
    if (response.success && response.data) {
      setInvoices(invoices.map(i => i.id === id ? response.data! : i));
    } else {
      setError(response.error || 'Failed to update invoice');
    }
    setLoading(false);
    return response;
  }, [invoices]);

  const deleteInvoice = useCallback(async (id: string) => {
    setLoading(true);
    const response = await api.deleteInvoice(id);
    if (response.success) {
      setInvoices(invoices.filter(i => i.id !== id));
    } else {
      setError(response.error || 'Failed to delete invoice');
    }
    setLoading(false);
    return response;
  }, [invoices]);

  return { invoices, loading, error, pagination, getInvoices, createInvoice, updateInvoice, deleteInvoice };
}

// Dashboard hooks
export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getStats = useCallback(async () => {
    setLoading(true);
    const response = await api.getDashboardStats();
    if (response.success && response.data) {
      setStats(response.data);
    } else {
      setError(response.error || 'Failed to load stats');
    }
    setLoading(false);
    return response;
  }, []);

  useEffect(() => {
    getStats();
  }, [getStats]);

  return { stats, loading, error, getStats };
}
