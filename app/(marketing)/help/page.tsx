'use client';

import { MarketingHeader } from '@/components/marketing-header';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search } from 'lucide-react';
import { useState } from 'react';

const helpCategories = {
  'Getting Started': [
    {
      title: 'Creating Your Account',
      content: 'Sign up for Encode CRM in minutes. Enter your email, password, and company name to get started.',
    },
    {
      title: 'Setting Up Your Team',
      content: 'Invite your team members to collaborate. You can assign different roles like admin, manager, and user.',
    },
    {
      title: 'First Steps',
      content: 'Start by adding your first contacts, then create opportunities to track your sales pipeline.',
    },
  ],
  'Features': [
    {
      title: 'Contact Management',
      content: 'Organize all your contacts and companies in one central location. Add notes, attach files, and track interactions.',
    },
    {
      title: 'Sales Pipeline',
      content: 'Visualize your sales opportunities through different stages. Track deal value, probability, and expected close dates.',
    },
    {
      title: 'Invoicing System',
      content: 'Create professional invoices, track payments, and manage overdue accounts all from one place.',
    },
    {
      title: 'Task & Activity Management',
      content: 'Never miss a follow-up. Create tasks, schedule activities, and assign them to team members.',
    },
  ],
  'Billing': [
    {
      title: 'Payment Methods',
      content: 'We accept credit cards, bank transfers, and digital wallets. Your payment information is encrypted.',
    },
    {
      title: 'Invoices',
      content: 'View and download your invoices from the billing section. They are sent to your registered email automatically.',
    },
    {
      title: 'Refunds',
      content: 'If you are not satisfied, we offer a 30-day money-back guarantee. No questions asked.',
    },
  ],
};

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Getting Started');

  const filtered = helpCategories[selectedCategory as keyof typeof helpCategories]?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <>
      <MarketingHeader />
      <main className="min-h-screen bg-card">
        {/* Header */}
        <section className="bg-gradient-to-br from-primary via-primary/90 to-accent px-4 py-16 text-primary-foreground">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold">Help & Support</h1>
            <p className="mt-4 text-primary-foreground/80">Find answers to your questions</p>

            <div className="mt-8 max-w-md mx-auto relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search help articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-background text-foreground"
              />
            </div>
          </div>
        </section>

        {/* Help Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="Getting Started">Getting Started</TabsTrigger>
                <TabsTrigger value="Features">Features</TabsTrigger>
                <TabsTrigger value="Billing">Billing</TabsTrigger>
              </TabsList>

              {Object.entries(helpCategories).map(([category, items]) => (
                <TabsContent key={category} value={category} className="space-y-4 mt-8">
                  {filtered.map((item, index) => (
                    <div key={index} className="rounded-lg border border-border bg-background p-6">
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.content}</p>
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No articles found matching your search.
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-background py-8">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>Need more help? <a href="/contact" className="text-primary hover:underline">Contact our support team</a></p>
          </div>
        </footer>
      </main>
    </>
  );
}
