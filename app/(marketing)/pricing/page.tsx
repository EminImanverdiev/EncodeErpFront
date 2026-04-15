'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { MarketingHeader } from '@/components/marketing-header';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'free',
    displayName: 'Free',
    price: 0,
    description: 'Perfect for getting started',
    features: [
      'Up to 5 team members',
      'Basic contact management',
      'Limited task tracking',
      '1 GB storage',
      'Email support',
      'Basic reporting',
    ],
  },
  {
    name: 'standard',
    displayName: 'Standard',
    price: 99,
    description: 'For growing businesses',
    features: [
      'Up to 25 team members',
      'Full contact management',
      'Advanced sales pipeline',
      'Invoice management',
      '100 GB storage',
      'Priority email support',
      'Advanced reporting',
      'Custom workflows',
      'API access',
    ],
    highlighted: true,
  },
  {
    name: 'custom',
    displayName: 'Custom',
    price: null,
    description: 'For enterprises',
    features: [
      'Unlimited team members',
      'All features included',
      'Custom integrations',
      'Dedicated support',
      'Unlimited storage',
      'SLA guarantee',
      'Advanced security',
      'Custom workflows',
      'Priority API access',
    ],
  },
];

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  
  const handlePlanClick = useCallback((planName: string) => {
    setLoadingPlan(planName);
  }, []);

  return (
    <>
      <MarketingHeader />
      <main className="min-h-screen">
        {/* Header */}
        <section className="bg-gradient-to-br from-background via-background to-secondary px-4 py-20">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your business needs. Scale up anytime.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="bg-card py-20">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-lg border transition-all ${
                    plan.highlighted
                      ? 'border-primary shadow-lg scale-105 bg-background'
                      : 'border-border bg-background'
                  } p-8`}
                >
                  <h2 className="text-2xl font-bold">{plan.displayName}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>

                  <div className="mt-6 mb-6">
                    {plan.price !== null ? (
                      <div>
                        <span className="text-4xl font-bold">${plan.price}</span>
                        <span className="text-muted-foreground">/month</span>
                      </div>
                    ) : (
                      <div className="text-4xl font-bold">Custom Pricing</div>
                    )}
                  </div>

                  <Button 
                    asChild 
                    className="w-full mb-8 gap-2" 
                    variant={plan.highlighted ? 'default' : 'outline'}
                    disabled={loadingPlan !== null}
                    onClick={() => handlePlanClick(plan.name)}
                  >
                    <Link href={`/plan-selection/${plan.name}`}>
                      {loadingPlan === plan.name ? 'Loading...' : 'Get Started'}
                      {loadingPlan !== plan.name && <ArrowRight className="h-4 w-4" />}
                    </Link>
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-background py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="max-w-2xl mx-auto space-y-8">
              {[
                {
                  q: 'Can I change plans anytime?',
                  a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.',
                },
                {
                  q: 'Do you offer discounts for annual billing?',
                  a: 'Yes, we offer 20% discount when you choose annual billing instead of monthly.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Yes, all plans come with a 14-day free trial. No credit card required to get started.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, bank transfers, and digital wallets like Apple Pay and Google Pay.',
                },
              ].map((faq, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-card py-8">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Encode CRM. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
