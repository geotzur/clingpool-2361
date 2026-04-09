import { Star } from 'lucide-react';

interface TestimonialCardProps {
  text: string;
  author: string;
  location: string;
  rating: number;
  service: string;
}

export function TestimonialCard({ text, author, location, rating, service }: TestimonialCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 border-l-4 border-l-primary flex flex-col h-full">
      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-accent text-accent" />
        ))}
      </div>
      <p className="text-slate-300 italic leading-relaxed flex-1 text-sm md:text-base mb-4">
        &ldquo;{text}&rdquo;
      </p>
      <div>
        <p className="font-semibold text-white font-heading">{author}</p>
        <p className="text-slate-400 text-sm">{location}</p>
        <span className="inline-block mt-2 bg-primary/30 text-primary-light text-xs px-3 py-1 rounded-full">
          {service}
        </span>
      </div>
    </div>
  );
}
