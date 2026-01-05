import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

interface AuthorCardProps {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  articlesCount: number;
  beat: string;
}

const featuredAuthors: AuthorCardProps[] = [
  {
    name: 'Sarah Chen',
    role: 'Senior Investigative Reporter',
    bio: 'Award-winning journalist specializing in corporate accountability and financial crimes.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    articlesCount: 127,
    beat: 'Investigations',
  },
  {
    name: 'Marcus Williams',
    role: 'Political Correspondent',
    bio: 'Covering East African politics and governance for over a decade.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    articlesCount: 89,
    beat: 'Politics',
  },
  {
    name: 'Amina Osei',
    role: 'Technology Editor',
    bio: 'Exploring the intersection of technology, society, and innovation across Africa.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    articlesCount: 156,
    beat: 'Technology',
  },
];

function AuthorCard({ name, role, bio, imageUrl, articlesCount, beat }: AuthorCardProps) {
  return (
    <div className="group p-6 rounded-xl bg-card glass-card hover:elevated-card transition-all duration-300 text-center">
      <div className="relative w-24 h-24 mx-auto mb-4">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full rounded-full object-cover ring-4 ring-accent/20 group-hover:ring-accent/40 transition-all"
        />
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-verified flex items-center justify-center">
          <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
      <Badge variant="category" className="mb-2">{beat}</Badge>
      <h3 className="font-serif text-xl font-semibold mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground mb-3">{role}</p>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{bio}</p>
      <p className="text-xs text-byline">{articlesCount} published articles</p>
    </div>
  );
}

export function AuthorsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <Badge variant="category" className="mb-4">Our Journalists</Badge>
          <h2 className="headline-lg mb-4">
            Meet the Voices Behind the Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our verified journalists bring expertise, integrity, and dedication to every story they tell.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featuredAuthors.map((author, index) => (
            <div
              key={author.name}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <AuthorCard {...author} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/authors"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
          >
            View all journalists
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
