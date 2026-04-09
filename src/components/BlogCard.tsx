import Link from 'next/link';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date?: string;
}

export function BlogCard({ slug, title, excerpt, category, date }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="group block">
      <div className="bg-white border border-slate-200/80 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
            <Tag size={10} />
            {category}
          </span>
          {date && (
            <span className="flex items-center gap-1 text-slate-400 text-xs">
              <Calendar size={10} />
              {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold font-heading text-surface-dark mb-2 group-hover:text-primary transition-colors line-clamp-2 flex-1">
          {title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {excerpt}
        </p>
        <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold">
          Read More <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
