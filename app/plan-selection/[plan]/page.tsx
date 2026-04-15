'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Package, Zap, Users, ShoppingCart, FileText, BarChart3, Briefcase, Settings } from 'lucide-react';

const modules = [
  {
    id: 'crm',
    name: 'CRM',
    description: 'Contact and customer relationship management',
    icon: Users,
    features: ['Contact Management', 'Sales Pipeline', 'Activity Tracking'],
  },
  {
    id: 'accounting',
    name: 'Accounting',
    description: 'Financial management and invoicing',
    icon: FileText,
    features: ['Invoicing', 'Expense Tracking', 'Financial Reports'],
  },
  {
    id: 'inventory',
    name: 'Inventory',
    description: 'Warehouse and stock management',
    icon: Package,
    features: ['Stock Tracking', 'Purchase Orders', 'Warehouse Management'],
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    description: 'Online store and sales management',
    icon: ShoppingCart,
    features: ['Product Catalog', 'Order Management', 'Payment Integration'],
  },
  {
    id: 'analytics',
    name: 'Analytics',
    description: 'Reports and business intelligence',
    icon: BarChart3,
    features: ['Custom Reports', 'Dashboards', 'KPI Tracking'],
  },
  {
    id: 'hr',
    name: 'Human Resources',
    description: 'Employee and payroll management',
    icon: Briefcase,
    features: ['Employee Database', 'Payroll', 'Leave Management'],
  },
  {
    id: 'automation',
    name: 'Automation',
    description: 'Workflow automation and integrations',
    icon: Zap,
    features: ['Workflow Builder', 'API Access', 'Custom Integrations'],
  },
  {
    id: 'settings',
    name: 'Settings',
    description: 'Advanced configuration and customization',
    icon: Settings,
    features: ['User Roles', 'Permissions', 'Custom Fields'],
  },
];

export default function PlanSelectionPage({ params }: { params: { plan: string } }) {
  const [selectedModules, setSelectedModules] = useState<string[]>(['crm']);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const toggleModule = useCallback((moduleId: string) => {
    setSelectedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  }, []);

  const handleNext = useCallback(() => {
    setIsLoading(true);
    sessionStorage.setItem('selectedPlan', params.plan);
    sessionStorage.setItem('selectedModules', JSON.stringify(selectedModules));
    router.push('/company-setup');
  }, [params.plan, selectedModules, router]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Pricing
          </Link>
          <h1 className="mt-4 text-3xl font-bold">Select Your Modules</h1>
          <p className="mt-2 text-muted-foreground">
            Choose the features you need for your {params.plan} plan. You can always add more later.
          </p>
        </div>
      </div>

      {/* Module Selection Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {modules.map((module) => {
            const Icon = module.icon;
            const isSelected = selectedModules.includes(module.id);

            return (
              <Card
                key={module.id}
                onClick={() => toggleModule(module.id)}
                className={`p-6 cursor-pointer transition-all border-2 ${
                  isSelected
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon className={`h-8 w-8 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}}
                    className="h-5 w-5 rounded border-primary"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1">{module.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
                <ul className="space-y-2">
                  {module.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-12 rounded-lg border border-border bg-card p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">Selected Plan</p>
              <p className="text-2xl font-bold capitalize">{params.plan}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Selected Modules</p>
              <p className="text-2xl font-bold">{selectedModules.length}</p>
            </div>
            <div className="flex items-end">
              <Button onClick={handleNext} disabled={isLoading} className="w-full gap-2">
                {isLoading ? 'Loading...' : 'Continue to Setup'}
                {!isLoading && <ArrowRight className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
