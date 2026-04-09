'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  slug: string;
  name: string;
  short_description: string;
  image?: string;
  index?: number;
}

function RevealImage({ src, alt, index = 0 }: { src: string; alt: string; index?: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <div ref={ref} className="relative h-48 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={inView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
        transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      >
        <Image src={src} alt={alt} fill className="object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </motion.div>
    </div>
  );
}

export function ServiceCard({ slug, name, short_description, image, index = 0 }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} className="group block">
      <motion.div
        whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
        className="overflow-hidden rounded-xl border border-slate-200/80 bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col"
      >
        {image ? (
          <RevealImage src={image} alt={name} index={index} />
        ) : (
          <div className="relative h-48 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20" />
          </div>
        )}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-xl font-bold font-heading text-surface-dark mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-4">
            {short_description}
          </p>
          <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold">
            Learn More <ArrowRight size={14} />
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
