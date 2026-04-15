# Encode CRM - Architecture Guide

## System Architecture

This document outlines the architectural decisions and patterns used in Encode CRM.

## Layer Architecture

```
┌─────────────────────────────────────────────────────┐
│                User Interface Layer                 │
│          (React Components + Pages)                 │
├─────────────────────────────────────────────────────┤
│              Custom Hooks Layer                     │
│    (useAuth, useContacts, useOpportunities, etc.)  │
├─────────────────────────────────────────────────────┤
│             API Service Layer                       │
│     (Centralized HTTP Client - api.ts)             │
├─────────────────────────────────────────────────────┤
│          Backend API (C# ASP.NET Core)             │
│    (Endpoints, Business Logic, Database)            │
└─────────────────────────────────────────────────────┘
```

## Core Patterns

### 1. Centralized API Service (lib/api.ts)

**Problem**: Without centralization, API calls scattered across components lead to:
- Duplicated code
- Inconsistent error handling
- Difficult to maintain/modify
- Hard to test

**Solution**: Single `ApiService` class handling all HTTP communication

```typescript
// ✅ CORRECT: Use through hooks
const { contacts, createContact } = useContacts();

// ❌ WRONG: Direct fetch calls in components
const response = await fetch('/api/contacts', ...);
```

**Benefits**:
- All endpoints in one place
- Consistent request/response handling
- Error handling centralized
- Easy to add auth headers
- One place to modify API logic

### 2. Custom Hooks Pattern (lib/hooks.ts)

**Purpose**: Provide business logic abstraction between components and API

```typescript
// Hook includes state management + API calls
const useContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  
  const getContacts = useCallback(async () => { ... }, []);
  const createContact = useCallback(async (data) => { ... }, []);
  
  return { contacts, loading, getContacts, createContact };
};

// Component uses hook
export function ContactsPage() {
  const { contacts, createContact } = useContacts();
  // ...
}
```

**Advantages**:
- Components stay clean and focused on UI
- Logic reusable across components
- Easy to test independently
- Clear separation of concerns

### 3. Type-Safe TypeScript (lib/types.ts)

All data structures defined as interfaces:

```typescript
interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  companyId: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

**Benefits**:
- Full IDE autocomplete
- Compile-time error checking
- Clear contracts between layers
- Self-documenting code

## Routing Structure

### Marketing Routes (No Auth Required)

```
/                    # Home - Features and CTA
/pricing             # Pricing plans
/help                # Help/FAQ section
/contact             # Contact form
/signin              # Sign in page
/signup              # Sign up (with plan selection)
/forgot-password     # Password reset flow
```

### Dashboard Routes (Auth Required)

```
/dashboard                    # Main CRM dashboard
/dashboard/contacts           # Contacts module
/dashboard/companies          # Companies module
/dashboard/opportunities      # Sales pipeline
/dashboard/invoices           # Invoicing
/dashboard/tasks              # Task management
/dashboard/settings           # User/company settings
  - Profile
  - Company info
  - Notifications
  - Security
  - Billing
```

## Component Hierarchy

### Page Components
- Located in `/app/(route)/page.tsx`
- Top-level containers
- Handle routing and layout
- Use custom hooks for data

### Layout Components
- `CRMSidebar` - Navigation for dashboard
- `MarketingHeader` - Header for marketing pages
- Positioned at group level for consistent structure

### UI Components
- Located in `/components/ui`
- From shadcn/ui library
- Reusable, unstyled building blocks
- Examples: Button, Card, Input, Dialog, etc.

## State Management Strategy

**No Redux/Zustand needed**. Instead:

1. **Local State** (useState): Form inputs, UI toggles
2. **Hook State** (custom hooks): Shared business logic
3. **Browser Storage** (localStorage): Auth tokens

```typescript
// Form state
const [formData, setFormData] = useState({...});

// Business logic state
const { contacts, loading } = useContacts();

// Auth state
const { user, company, signIn } = useAuth();
```

## Data Flow

### Creating a Contact

```
Component Form Submit
        ↓
   useContacts Hook
        ↓
   api.createContact()
        ↓
  HTTP POST to Backend
        ↓
Backend Processing
        ↓
Response received
        ↓
setState in Hook
        ↓
Component Re-renders
        ↓
User sees new contact
```

## API Communication Pattern

### Request Structure
```typescript
api.createContact({
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  companyId: "123",
  tags: ["important"]
})
```

### Response Structure
```typescript
{
  success: true,
  data: {
    id: "contact-456",
    firstName: "John",
    // ... all contact fields
    createdAt: "2024-04-15T10:30:00Z"
  }
}

// Or on error:
{
  success: false,
  error: "Email already exists"
}
```

## Authentication Flow

```
Sign Up Form
    ↓
api.signUp(email, password, firstName, lastName, companyName)
    ↓
Backend creates user & company
    ↓
Returns { user, company, token, refreshToken }
    ↓
useAuth hook stores token in localStorage
    ↓
All future requests include Authorization header
    ↓
Token added: Authorization: Bearer {token}
```

## Multi-Tenancy Implementation

### Company Isolation
- Each user belongs to one company
- All API responses filtered by `companyId`
- Subdomain routing: `company-name.encode.com`

### API Layer Responsibility
- Backend checks user.companyId on all requests
- Prevents cross-company data access
- Soft isolation (application level, not DB level)

### Frontend Layer
- No direct access to other company data
- API enforces security
- User interface respects company context

## Error Handling

### API Level
```typescript
private async request<T>(
  endpoint: string,
  options: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const error = await response.json();
      return {
        success: false,
        error: error.message
      };
    }
    return { success: true, data: await response.json() };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
```

### Hook Level
```typescript
const createContact = async (data) => {
  const response = await api.createContact(data);
  if (!response.success) {
    setError(response.error);
    toast.error(response.error);
  } else {
    setContacts([...contacts, response.data]);
    toast.success('Contact created!');
  }
};
```

## Environment Configuration

```bash
NEXT_PUBLIC_API_BASE_URL  # Backend API endpoint
NEXT_PUBLIC_APP_NAME      # App display name
NEXT_PUBLIC_APP_URL       # Frontend URL
```

## Styling Strategy

- **Tailwind CSS 4** - Utility-first CSS
- **Design Tokens** - Custom colors in globals.css
- **Dark Mode** - CSS variables for light/dark
- **Components** - shadcn/ui + custom components

### Color Palette
```css
--primary: oklch(0.38 0.23 254.77);      /* Blue */
--secondary: oklch(0.94 0.05 244);       /* Light blue */
--accent: oklch(0.57 0.2 258);           /* Purple */
--destructive: oklch(0.577 0.245 27.325) /* Red */
```

## Performance Considerations

1. **Code Splitting**
   - Next.js automatic route-based code splitting
   - Separate bundles for marketing and dashboard

2. **Data Fetching**
   - Hooks fetch on mount
   - No unnecessary re-renders
   - Pagination for large datasets

3. **Image Optimization**
   - Next.js Image component
   - Automatic format selection
   - Lazy loading

4. **Bundle Size**
   - Tailwind CSS tree-shaking
   - Only imported components loaded
   - Recharts for charting (lightweight)

## Testing Strategy

### Unit Tests
- Custom hooks
- API service methods
- Utility functions

### Integration Tests
- Page components with hooks
- Form submission flows
- Authentication flows

### E2E Tests
- User signup journey
- Contact creation workflow
- Invoice management

## Future Enhancements

1. **Real-time Features**
   - WebSocket for live updates
   - Real-time notifications

2. **Advanced Analytics**
   - Custom dashboards
   - Exportable reports
   - Predictive analytics

3. **Integrations**
   - Email (Gmail, Outlook)
   - Calendar sync
   - Payment processors

4. **Performance**
   - Database query optimization
   - Caching strategy
   - CDN for assets

## Security Considerations

1. **Frontend**
   - JWT tokens in localStorage
   - HTTPS only in production
   - XSS protection (React escaping)

2. **Backend (Recommended)**
   - Password hashing (bcrypt)
   - Rate limiting
   - Input validation
   - SQL injection prevention
   - CORS configuration

3. **API**
   - Authorization headers required
   - Company ID validation
   - Token expiration
   - Refresh token rotation
