'use client';

import Link from 'next/link';
import { MarketingHeader } from '@/components/marketing-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Users, FileText, Package, ShoppingCart, BarChart3, Briefcase, Zap, Settings } from 'lucide-react';

const modules = [
  {
    icon: Users,
    title: 'CRM',
    description: 'Complete customer relationship management with contact tracking, sales pipeline, and activity management.',
    features: ['Contact Management', 'Sales Pipeline', 'Activity Tracking', 'Lead Scoring'],
  },
  {
    icon: FileText,
    title: 'Accounting',
    description: 'Full financial management system with invoicing, expense tracking, and comprehensive reporting.',
    features: ['Invoicing', 'Expense Tracking', 'Financial Reports', 'Tax Management'],
  },
  {
    icon: Package,
    title: 'Inventory',
    description: 'Powerful warehouse management with real-time stock tracking and purchase order management.',
    features: ['Stock Tracking', 'Purchase Orders', 'Warehouse Management', 'Barcodes'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    description: 'Complete online store management with product catalog, orders, and integrated payments.',
    features: ['Product Catalog', 'Order Management', 'Payment Integration', 'Shipping'],
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Advanced reporting and business intelligence with custom dashboards and KPI tracking.',
    features: ['Custom Reports', 'Dashboards', 'KPI Tracking', 'Forecasting'],
  },
  {
    icon: Briefcase,
    title: 'Human Resources',
    description: 'Complete HR system with employee management, payroll, and leave tracking.',
    features: ['Employee Database', 'Payroll', 'Leave Management', 'Performance Tracking'],
  },
  {
    icon: Zap,
    title: 'Automation',
    description: 'Workflow automation and API integrations to connect all your business tools.',
    features: ['Workflow Builder', 'API Access', 'Custom Integrations', 'Task Automation'],
  },
  {
    icon: Settings,
    title: 'Settings & Config',
    description: 'Advanced customization with user roles, permissions, and custom fields.',
    features: ['User Roles', 'Permissions', 'Custom Fields', 'Branding'],
  },
];

export default function HomePage() {
  return (
    <>
      <MarketingHeader />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary px-4 py-20 md:py-32">
          <div className="container mx-auto">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Business Management Platform{' '}
                <span className="text-primary">Made Simple</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
                Encode CRM is a modular business management platform similar to Odoo. Choose only the modules you need and scale as you grow.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/pricing">
                    Start Free Trial
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/help">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="bg-card py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold md:text-5xl">Powerful Modules</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Choose the modules that fit your business needs. Mix and match to create the perfect solution.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {modules.map((module, index) => {
                const Icon = module.icon;
                return (
                  <Card
                    key={index}
                    className="p-6 hover:shadow-lg transition-all hover:border-primary/50 group"
                  >
                    <Icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-lg mb-2">{module.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
                    <ul className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground">
                          ✓ {feature}
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-background py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>
              <p className="mt-4 text-muted-foreground">Get started in just a few simple steps</p>
            </div>

            <div className="grid gap-8 md:grid-cols-4">
              {[
                {
                  step: '1',
                  title: 'Choose Plan',
                  description: 'Select Free, Standard, or Custom plan that matches your needs',
                },
                {
                  step: '2',
                  title: 'Select Modules',
                  description: 'Pick the features you need - CRM, Accounting, Inventory, and more',
                },
                {
                  step: '3',
                  title: 'Setup Company',
                  description: 'Create your company account and choose your unique subdomain',
                },
                {
                  step: '4',
                  title: 'Start Using',
                  description: 'Access your dashboard immediately and start managing your business',
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="bg-card py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold md:text-4xl">Simple Pricing</h2>
              <p className="mt-4 text-muted-foreground">Flexible plans for businesses of all sizes</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto mb-8">
              {[
                { name: 'Free', price: '$0', desc: 'Perfect for starting out' },
                { name: 'Standard', price: '$99', desc: 'For growing businesses' },
                { name: 'Custom', price: 'Custom', desc: 'For enterprises' },
              ].map((plan, index) => (
                <Card key={index} className={`p-8 text-center ${index === 1 ? 'border-primary shadow-lg' : ''}`}>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.desc}</p>
                  <p className="text-4xl font-bold mb-6">{plan.price}</p>
                  <Button asChild variant={index === 1 ? 'default' : 'outline'} className="w-full">
                    <Link href="/pricing">Learn More</Link>
                  </Button>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="gap-2">
                <Link href="/pricing">
                  View All Plans
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">Ready to get started?</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">
              Start your free trial today and experience the power of a modular business management platform.
            </p>
            <Button asChild variant="secondary" size="lg" className="mt-8 gap-2">
              <Link href="/pricing">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-background py-8">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Encode CRM. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
