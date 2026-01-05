import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="premium" className="mb-6 animate-fade-in">
            <Sparkles className="w-3 h-3 mr-1" />
            Join Thousands of Journalists
          </Badge>
          
          <h2 className="headline-xl mb-6 animate-fade-in animation-delay-200">
            Your Stories Deserve a{' '}
            <span className="text-accent">Trusted Platform</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in animation-delay-400">
            Whether you're an independent reporter or leading a newsroom, Journalism-101 gives you the tools to write, publish, and monetize impactful journalism.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-600">
            <Button variant="premium" size="xl">
              Start Writing Free
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="xl">
              Request a Demo
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground animate-fade-in animation-delay-600">
            No credit card required • Free forever for individuals • Newsroom plans available
          </p>
        </div>
      </div>
    </section>
  );
}
