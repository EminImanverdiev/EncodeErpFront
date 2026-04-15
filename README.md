# Encode CRM - Business Management Platform

A comprehensive CRM (Customer Relationship Management) system built with React, Next.js 16, TypeScript, and Tailwind CSS. Inspired by Odoo, Encode CRM provides a complete solution for managing contacts, sales pipelines, invoices, and business operations.

## Features

### Marketing Pages
- **Home Page** - Professional landing page showcasing features and value proposition
- **Pricing Page** - Multiple subscription tiers (Free, Standard, Custom)
- **Help/FAQ** - Self-service knowledge base with searchable articles
- **Contact Page** - Direct contact form with company information

### Authentication System
- **Sign In** - Secure user authentication with email/password
- **Sign Up** - Multi-step registration with plan selection
- **Password Reset** - Forgot password flow with email verification
- **Session Management** - JWT-based authentication with token refresh

### CRM Modules

#### Contacts Management
- Add, edit, delete contacts
- Track contact information (email, phone, position, company)
- Tag and organize contacts
- Search and filter functionality

#### Companies
- Manage company accounts
- Track industry, employee count, status
- Store company websites and contact details
- Classify as prospect, customer, or inactive

#### Sales Pipeline
- Visualize opportunities through sales stages (Lead → Closed)
- Track deal value and win probability
- Monitor expected close dates
- Pipeline analytics and reporting
- Stage-by-stage revenue tracking

#### Invoicing System
- Create professional invoices
- Track payment status (Draft, Sent, Viewed, Paid, Overdue)
- Manage tax and discount amounts
- Send invoices to clients
- Revenue and payment analytics

#### Task Management
- Create and assign tasks
- Set priority levels (Low, Medium, High)
- Track due dates
- Mark tasks as complete
- Task completion metrics

### Dashboard
- Key performance indicators (KPIs)
- Revenue trend analysis
- Sales pipeline visualization
- Quick action buttons
- Real-time activity feeds

### Settings
- **Profile Settings** - Update user information
- **Company Settings** - Manage company details
- **Notifications** - Control notification preferences
- **Security** - Password management and 2FA
- **Billing** - Subscription management and invoices

## Tech Stack

- **Frontend Framework**: Next.js 16 with App Router
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui
- **Charts**: Recharts
- **Toast Notifications**: Sonner
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## Project Structure

```
/app
  /(marketing)          # Marketing pages
    /page.tsx           # Home
    /pricing/page.tsx   # Pricing
    /help/page.tsx      # Help/FAQ
    /contact/page.tsx   # Contact form
  /(auth)              # Authentication pages
    /signin/page.tsx    # Sign in
    /signup/page.tsx    # Sign up (multi-step)
    /forgot-password/   # Password reset
  /(dashboard)         # CRM Dashboard
    /dashboard/        # Main dashboard
      /contacts/       # Contacts module
      /companies/      # Companies module
      /opportunities/  # Sales pipeline
      /invoices/       # Invoicing
      /tasks/          # Task management
      /settings/       # Settings

/components
  /ui                  # shadcn/ui components
  /marketing-header.tsx
  /crm-sidebar.tsx

/lib
  /api.ts             # Centralized API service
  /hooks.ts           # Custom React hooks
  /types.ts           # TypeScript type definitions
  /utils.ts           # Utility functions

/public
  /logo-encode.svg    # Company logo
```

## API Architecture

All API calls are centralized in `/lib/api.ts` with a clean service layer pattern:

```typescript
// Components use custom hooks
const { contacts, createContact } = useContacts();

// Hooks call the API service
const response = await api.createContact(data);

// API service handles all HTTP requests
const ApiService {
  private request<T>(endpoint, options)
  async createContact(data)
  async getContacts(page, pageSize, search)
  // ... all endpoints
}
```

This ensures:
- No scattered API calls across components
- Centralized error handling
- Consistent request/response patterns
- Easy to test and maintain
- Single point of modification for API changes

## Getting Started

### Prerequisites
- Node.js 18+ (with pnpm)
- Environment variables configured

### Installation

1. Clone the repository:
```bash
git clone https://github.com/encode/encode-crm.git
cd encode-crm
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Update NEXT_PUBLIC_API_BASE_URL with your API endpoint
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

### Key Scripts
```bash
pnpm dev       # Start dev server
pnpm build     # Build for production
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

### Code Structure Guidelines

1. **API Layer**: All backend communication through `/lib/api.ts`
2. **Custom Hooks**: Business logic in `/lib/hooks.ts`
3. **Type Safety**: TypeScript types in `/lib/types.ts`
4. **Components**: Reusable UI in `/components/ui`
5. **Pages**: Route handlers in `/app/(route)/page.tsx`

## Multi-Tenancy

The CRM supports company-specific subdomains:
- Structure: `company-name.encode.com`
- Each company has isolated data and users
- Free tier limited to 5 users
- Standard tier up to 25 users
- Custom tier for enterprises with unlimited users

## Authentication Flow

1. User signs up with email and company name
2. Selects a pricing plan (Free/Standard/Custom)
3. Receives JWT token on successful signup
4. Token stored in localStorage
5. All API requests include Authorization header
6. Token refresh on expiration using refresh token

## Database Schema (Backend)

The backend should implement these entities:

- **Users** - User accounts and roles
- **Companies** - Company accounts with subscription info
- **Contacts** - Individual contact records
- **ContactCompanies** - Company accounts in CRM
- **Opportunities** - Sales pipeline deals
- **Activities** - Tasks, calls, meetings, notes
- **Invoices** - Invoice records
- **Subscriptions** - Subscription and billing info

## Features Roadmap

- Advanced reporting and analytics
- Email integration (Gmail/Outlook)
- Calendar sync
- Mobile app
- API webhooks
- Custom fields
- Workflow automation
- Team collaboration tools
- File attachments
- Activity timeline

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Ensure tests pass

## License

This project is licensed under the MIT License.

## Support

For support, email support@encode.com or visit our help center at [encode.com/help](https://encode.com/help)

## Acknowledgments

- Inspired by Odoo's comprehensive feature set
- Built with modern React and Next.js best practices
- UI components from shadcn/ui
- Icons from Lucide React
