'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';

export default function CompanySetupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('free');
  const [selectedModules, setSelectedModules] = useState<string[]>(['crm']);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    subdomain: '',
    email: '',
    phone: '',
    country: 'Azerbaijan',
    language: 'en',
    industryType: 'Technology',
    companySize: '1-10',
  });

  useEffect(() => {
    // Load selections from session storage
    if (typeof window !== 'undefined') {
      const plan = sessionStorage.getItem('selectedPlan') || 'free';
      const modules = JSON.parse(sessionStorage.getItem('selectedModules') || '["crm"]');
      setSelectedPlan(plan);
      setSelectedModules(modules);
      setIsInitialized(true);
    }
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      
      // Auto-generate subdomain from company name
      if (name === 'companyName') {
        updated.subdomain = value
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
      }
      
      return updated;
    });
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Store in session for next page
      sessionStorage.setItem('companySetup', JSON.stringify({
        ...formData,
        plan: selectedPlan,
        modules: selectedModules,
      }));
      
      // Quick redirect without API call for now
      await router.push('/signup');
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  }, [formData, selectedPlan, selectedModules, router]);

  const subdomain = `${formData.subdomain}.encode.com`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
      {/* Progress Bar */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                1
              </div>
              <span>Plan</span>
            </div>
            <div className="h-1 w-8 bg-primary" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                2
              </div>
              <span>Modules</span>
            </div>
            <div className="h-1 w-8 bg-primary" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                3
              </div>
              <span className="font-semibold">Company Setup</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Complete Your Setup</h1>
              <p className="mt-2 text-muted-foreground">
                Just a few more details to get your company ready. Your company will be accessible at:
              </p>
              <div className="mt-4 p-4 bg-secondary rounded-lg">
                <p className="font-mono font-semibold text-primary">{subdomain}</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">First and Last Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Emin Qasımzadə"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Eminx"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company Subdomain</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    name="subdomain"
                    value={formData.subdomain}
                    onChange={handleInputChange}
                    required
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                  <span className="text-muted-foreground">.encode.com</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Your unique company URL</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="emin@eminx.com"
                    required
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+994 50 123 45 67"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Country</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option>Azerbaijan</option>
                    <option>Turkey</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Germany</option>
                    <option>France</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Language</label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="en">English</option>
                    <option value="az">Azərbaycanca</option>
                    <option value="tr">Türkçe</option>
                    <option value="de">Deutsch</option>
                    <option value="fr">Français</option>
                  </select>
                </div>
              </div>

              {/* Industry & Company Size Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Industry Type</label>
                  <select
                    name="industryType"
                    value={formData.industryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option>Technology</option>
                    <option>Retail</option>
                    <option>Manufacturing</option>
                    <option>Services</option>
                    <option>Healthcare</option>
                    <option>Finance</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company Size</label>
                  <select
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option>1-10</option>
                    <option>11-50</option>
                    <option>51-200</option>
                    <option>201-500</option>
                    <option>500+</option>
                  </select>
                </div>
              </div>

              {/* Selected Modules Summary */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold mb-4">Your Setup</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Plan</p>
                    <p className="font-semibold capitalize">{selectedPlan}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Modules</p>
                    <p className="font-semibold">{selectedModules.length} selected</p>
                  </div>
                </div>
              </div>

              {/* Agreement */}
              <div className="bg-secondary p-4 rounded-lg text-sm">
                <p className="text-muted-foreground">
                  By clicking &quot;Create Account&quot;, you agree to our{' '}
                  <Link href="/help" className="text-primary hover:underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/help" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-6">
                <Button
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isLoading}
                  className="flex-1 gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button disabled={isLoading} type="submit" className="flex-1 gap-2">
                  {isLoading ? 'Creating...' : 'Create Account'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
