import { Link } from 'react-router-dom';
import { Globe, Landmark, Briefcase, Cpu, Palette, Trophy, Lightbulb, Search } from 'lucide-react';

const categories = [
  { name: 'World', icon: Globe, count: 1234, color: 'from-blue-500 to-blue-600' },
  { name: 'Politics', icon: Landmark, count: 892, color: 'from-red-500 to-red-600' },
  { name: 'Business', icon: Briefcase, count: 756, color: 'from-green-500 to-green-600' },
  { name: 'Technology', icon: Cpu, count: 1089, color: 'from-purple-500 to-purple-600' },
  { name: 'Culture', icon: Palette, count: 634, color: 'from-pink-500 to-pink-600' },
  { name: 'Sports', icon: Trophy, count: 521, color: 'from-orange-500 to-orange-600' },
  { name: 'Opinion', icon: Lightbulb, count: 445, color: 'from-yellow-500 to-yellow-600' },
  { name: 'Investigations', icon: Search, count: 189, color: 'from-slate-500 to-slate-600' },
];

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="headline-lg mb-4">Explore by Beat</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive deep into the topics that matter most. Our journalists cover every angle.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/category/${category.name.toLowerCase()}`}
              className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 animate-fade-in hover:shadow-lg"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-lg font-semibold mb-1 group-hover:text-accent transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.count.toLocaleString()} stories
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
