import { Badge } from '@/components/ui/badge';
import { ArticleCard } from './ArticleCard';

const featuredStories = [
  {
    title: 'Inside the Climate Summit: What World Leaders Agreed to Behind Closed Doors',
    excerpt: 'Exclusive access reveals the heated negotiations and last-minute compromises that shaped the historic agreement.',
    category: 'World',
    author: 'Sarah Chen',
    date: 'Jan 5, 2026',
    readTime: '12 min read',
    imageUrl: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&h=600&fit=crop',
    status: 'verified' as const,
    featured: true,
    views: 45230,
  },
  {
    title: 'The Rise of AI in African Newsrooms',
    excerpt: 'How artificial intelligence is transforming journalism across the continent.',
    category: 'Technology',
    author: 'Amina Osei',
    date: 'Jan 4, 2026',
    readTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    status: 'verified' as const,
  },
  {
    title: 'Analysis: The Economic Impact of New Trade Policies',
    excerpt: 'Breaking down what the latest trade agreements mean for local businesses.',
    category: 'Business',
    author: 'Marcus Williams',
    date: 'Jan 4, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    status: 'opinion' as const,
  },
  {
    title: 'Breaking: Major Corruption Scandal Uncovered',
    excerpt: 'Investigative report reveals systematic misuse of public funds.',
    category: 'Investigations',
    author: 'James Mwangi',
    date: 'Jan 5, 2026',
    readTime: '15 min read',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop',
    status: 'breaking' as const,
  },
];

export function FeaturedStoriesSection() {
  const [mainStory, ...otherStories] = featuredStories;

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <Badge variant="category" className="mb-2">Featured Stories</Badge>
            <h2 className="headline-lg">Today's Top Stories</h2>
          </div>
          <a
            href="/stories"
            className="hidden md:inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Main featured story */}
          <div className="lg:row-span-2 animate-fade-in">
            <ArticleCard {...mainStory} />
          </div>

          {/* Secondary stories */}
          <div className="grid gap-6">
            {otherStories.map((story, index) => (
              <div
                key={story.title}
                className="animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                <ArticleCard {...story} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
