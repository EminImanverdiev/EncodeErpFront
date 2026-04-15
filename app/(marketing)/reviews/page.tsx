'use client';

import { useState } from 'react';
import { MarketingHeader } from '@/components/marketing-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Seyfulla Hüseynov',
    title: 'Chief Accountant',
    company: '"Consumer Goods Expertise Center" LLC',
    text: 'Since 2018, Encode ERP has greatly contributed to our accounting and financial reporting. The automatic generation of IFRS financial statements has made our work much easier. Integration from online certificate database, bank statements, and VAT deposits has saved us significant time while ensuring accuracy.',
    rating: 5,
  },
  {
    name: 'Leyla Mammadova',
    title: 'Finance Director',
    company: 'Manufacturing Corp',
    text: 'The modular approach of Encode CRM allowed us to implement only what we needed and scale as we grew. Excellent support and seamless integrations with our existing systems. Highly recommended for businesses moving to international standards.',
    rating: 5,
  },
  {
    name: 'Amir Qasimov',
    title: 'Operations Manager',
    company: 'Logistics Solutions Inc',
    text: 'Managing our warehouse and inventory has never been easier. Real-time stock tracking and automated purchase orders reduced our operational costs significantly. The reporting tools provide deep insights into our business performance.',
    rating: 5,
  },
  {
    name: 'Fatima Azarova',
    title: 'CEO',
    company: 'E-Commerce Solutions',
    text: 'Encode CRM transformed how we manage our customer relationships. The integrated e-commerce module allowed us to streamline our entire sales process. Customer support is responsive and the platform is constantly improving with new features.',
    rating: 5,
  },
  {
    name: 'Rasim Mammadov',
    title: 'Warehouse Manager',
    company: 'Distribution Center',
    text: 'The inventory management features are outstanding. We reduced our stock discrepancies by 95% and improved order fulfillment time significantly. The barcode scanning and real-time updates make our work much more efficient.',
    rating: 5,
  },
  {
    name: 'Aida Hasanova',
    title: 'Business Analyst',
    company: 'Tech Consultancy Group',
    text: 'The analytics and reporting capabilities exceeded our expectations. Custom dashboards give us real-time insights into all aspects of our business. This has helped us make data-driven decisions and improve profitability.',
    rating: 5,
  },
];

export default function ReviewsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const itemsPerView = 3;
  const totalSlides = Math.ceil(testimonials.length / itemsPerView);

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const startIndex = currentIndex * itemsPerView;
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + itemsPerView);

  return (
    <>
      <MarketingHeader />
      <main className="min-h-screen">
        {/* Header */}
        <section className="bg-gradient-to-br from-background via-background to-secondary px-4 py-20">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Customer Reviews
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              See what our customers say about Encode CRM and how it&apos;s transforming their businesses.
            </p>
          </div>
        </section>

        {/* Carousel Section */}
        <section className="bg-card py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="relative max-w-6xl mx-auto">
              {/* Testimonials Carousel */}
              <div className="grid gap-8 md:grid-cols-3">
                {visibleTestimonials.map((testimonial, index) => (
                  <Card
                    key={startIndex + index}
                    className={`p-6 flex flex-col transition-all duration-300 ${
                      direction === 'right'
                        ? 'animate-in fade-in slide-in-from-right-4'
                        : 'animate-in fade-in slide-in-from-left-4'
                    }`}
                  >
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="h-5 w-5 fill-primary"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-foreground mb-6 flex-grow text-sm leading-relaxed">
                      &quot;{testimonial.text}&quot;
                    </p>

                    {/* Author Info */}
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-center gap-4 mt-12">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePrev}
                  className="h-10 w-10 rounded-full"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                {/* Dots */}
                <div className="flex gap-2">
                  {[...Array(totalSlides)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentIndex
                          ? 'w-6 bg-primary'
                          : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNext}
                  className="h-10 w-10 rounded-full"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>

              {/* Slide Counter */}
              <div className="text-center mt-8 text-sm text-muted-foreground">
                Slide {currentIndex + 1} of {totalSlides}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-background py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-4 text-center max-w-4xl mx-auto">
              {[
                { number: '500+', label: 'Happy Customers' },
                { number: '98%', label: 'Satisfaction Rate' },
                { number: '50+', label: 'Industry Types' },
                { number: '24/7', label: 'Support Available' },
              ].map((stat, index) => (
                <div key={index}>
                  <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">Join Our Growing Community</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">
              Start your free trial today and see why thousands of businesses trust Encode CRM.
            </p>
            <Button asChild variant="secondary" size="lg" className="mt-8">
              <a href="/pricing">Start Free Trial</a>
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
