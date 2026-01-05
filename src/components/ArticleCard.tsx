import { Badge } from '@/components/ui/badge';
import { Clock, User, Eye } from 'lucide-react';

interface ArticleCardProps {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  status?: 'verified' | 'in-review' | 'opinion' | 'breaking';
  featured?: boolean;
  views?: number;
}

export function ArticleCard({
  title,
  excerpt,
  category,
  author,
  date,
  readTime,
  imageUrl,
  status = 'verified',
  featured = false,
  views,
}: ArticleCardProps) {
  const statusLabels = {
    verified: 'Verified',
    'in-review': 'In Review',
    opinion: 'Opinion',
    breaking: 'Breaking',
  };

  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-xl bg-card elevated-card">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
            <img
              src={imageUrl}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent md:hidden" />
          </div>
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="category">{category}</Badge>
              <Badge variant={status}>{statusLabels[status]}</Badge>
            </div>
            <h2 className="headline-md mb-3 group-hover:text-accent transition-colors line-clamp-3">
              {title}
            </h2>
            <p className="text-muted-foreground mb-4 line-clamp-2">
              {excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-byline">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {author}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {readTime}
              </span>
              {views && (
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {views.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative overflow-hidden rounded-xl bg-card glass-card hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="category">{category}</Badge>
            <Badge variant={status}>{statusLabels[status]}</Badge>
          </div>
          <h3 className="font-serif text-xl font-semibold text-primary-foreground leading-snug line-clamp-2">
            {title}
          </h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-byline">
          <span>{author}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readTime}
          </span>
        </div>
      </div>
    </article>
  );
}
