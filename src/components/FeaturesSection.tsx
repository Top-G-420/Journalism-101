import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Users, TrendingUp, Lock, PenTool, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: PenTool,
    title: 'Professional Editor',
    description: 'Rich text editing with auto-save, version history, and multimedia support.',
  },
  {
    icon: Shield,
    title: 'Verified Content',
    description: 'Built-in fact-checking status and source attribution for credibility.',
  },
  {
    icon: Users,
    title: 'Newsroom Collaboration',
    description: 'Editorial workflows, story pitches, and role-based permissions.',
  },
  {
    icon: Lock,
    title: 'Secure & Private',
    description: 'Two-factor authentication, encrypted tips, and draft protection.',
  },
  {
    icon: TrendingUp,
    title: 'Monetization Tools',
    description: 'Subscriptions, paywalls, and M-Pesa integration for earning.',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    description: 'Track views, engagement, and audience growth in real-time.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <Badge variant="category" className="mb-4">Platform Features</Badge>
          <h2 className="headline-lg mb-4">
            Everything Journalists Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From distraction-free writing to secure monetization, we've built the tools that empower great journalism.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl bg-card glass-card hover:elevated-card transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="premium" size="xl">
            Explore All Features
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
