import Link from 'next/link';
import Image from 'next/image';
import { MapPin } from 'lucide-react';

interface AreaCardProps {
  slug: string;
  name: string;
  description: string;
  image?: string;
}

export function AreaCard({ slug, name, description, image }: AreaCardProps) {
  return (
    <Link href={`/areas/${slug}`} className="group block">
      <div className="relative h-56 rounded-xl overflow-hidden">
        {image ? (
          <>
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent">
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <MapPin size={80} className="text-white" />
            </div>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <div className="flex items-center gap-2 mb-1">
            <MapPin size={14} className="text-accent flex-shrink-0" />
            <h3 className="text-xl font-bold font-heading">{name}</h3>
          </div>
          <p className="text-white/75 text-xs leading-relaxed line-clamp-2">{description}</p>
        </div>
      </div>
    </Link>
  );
}
