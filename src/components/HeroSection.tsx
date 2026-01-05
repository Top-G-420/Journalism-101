import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Shield, Users, FileText } from 'lucide-react';
import heroImage from '@/assets/hero-newsroom.jpg';

const stats = [
  { label: 'Active Journalists', value: '12,000+' },
  { label: 'Published Stories', value: '850K+' },
  { label: 'Reader Trust Score', value: '98%' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern newsroom"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Breaking news ticker */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-in">
            <Badge variant="breaking" className="gap-1">
              <span className="w-2 h-2 rounded-full bg-current" />
              LIVE
            </Badge>
            <span className="text-sm text-primary-foreground/70">
              Platform now serving 12,000+ journalists worldwide
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6 animate-fade-in animation-delay-200">
            Where Great Journalism{' '}
            <span className="text-accent">Finds Its Voice</span>
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in animation-delay-400 leading-relaxed">
            The trusted platform for independent reporters and newsrooms to write, publish, collaborate, and monetize impactful stories.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in animation-delay-600">
            <Button variant="hero" size="xl">
              Start Writing Free
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="hero-outline" size="xl">
              <Play className="h-5 w-5" />
              Watch Platform Tour
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-6 text-sm text-primary-foreground/60 animate-fade-in animation-delay-600">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>End-to-end encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Newsroom collaboration</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Fact-check integration</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary-foreground/10 backdrop-blur-sm border-t border-primary-foreground/10">
        <div className="container">
          <div className="grid grid-cols-3 gap-4 py-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${800 + index * 100}ms` }}
              >
                <div className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-primary-foreground/60 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
