import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, Bell, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
  'Politics',
  'World',
  'Business',
  'Technology',
  'Culture',
  'Sports',
  'Opinion',
  'Investigations',
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top bar */}
      <div className="border-b border-border/50">
        <div className="container flex h-10 items-center justify-between text-sm">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link to="/subscribe" className="text-muted-foreground hover:text-foreground transition-colors">
              Subscribe
            </Link>
            <Link to="/newsletter" className="text-muted-foreground hover:text-foreground transition-colors">
              Newsletters
            </Link>
            <Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-headline">
                Journalism-101
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground -mt-1">
                Truth in Every Word
              </span>
            </div>
          </Link>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="hero" size="sm" className="hidden md:flex">
              Start Writing
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Categories navigation */}
        <nav className="hidden md:flex items-center justify-center gap-1 py-2 border-t border-border/50">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
            >
              {category}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
            </Link>
          ))}
          <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
            More <ChevronDown className="h-4 w-4" />
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container py-4 space-y-1">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase()}`}
                className="block px-4 py-3 text-base font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {category}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-border space-y-2">
              <Link to="/login" className="block px-4 py-3 text-base font-medium text-foreground hover:bg-muted rounded-lg">
                Sign In
              </Link>
              <Button variant="hero" className="w-full">
                Start Writing
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
