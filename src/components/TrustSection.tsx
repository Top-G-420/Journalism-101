import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Shield, Scale, Eye } from 'lucide-react';

const principles = [
  {
    icon: CheckCircle,
    title: 'Accuracy First',
    description: 'Every story is fact-checked before publication. Corrections are issued promptly and transparently.',
  },
  {
    icon: Shield,
    title: 'Source Protection',
    description: 'We never reveal anonymous sources. Encrypted tip submissions protect whistleblowers.',
  },
  {
    icon: Scale,
    title: 'Fair & Balanced',
    description: 'Clear separation between news and opinion. All perspectives are represented fairly.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'Edit history visible on all articles. Funding sources and potential conflicts disclosed.',
  },
];

export function TrustSection() {
  return (
    <section className="py-20 md:py-32 gradient-hero text-primary-foreground overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container relative">
        <div className="text-center mb-16">
          <Badge variant="premium" className="mb-4">Our Commitment</Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Built on Trust
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            In an era of misinformation, Journalism-101 stands for editorial integrity, transparency, and the highest journalistic standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className="p-6 rounded-xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <principle.icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{principle.title}</h3>
                  <p className="text-primary-foreground/70">{principle.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero-outline" size="xl">
            Read Our Editorial Standards
          </Button>
        </div>
      </div>
    </section>
  );
}
