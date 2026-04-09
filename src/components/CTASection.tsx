import Image from 'next/image';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { GradientBackground } from './GradientBackground';
import { FloatingShapes } from './FloatingShapes';
import { company, ctaContent, images } from '@/lib/data';

export function CTASection({
  headline,
  subtext,
  buttonText,
}: {
  headline?: string;
  subtext?: string;
  buttonText?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      {images.cta_bg && (
        <Image
          src={images.cta_bg}
          alt="ClingPool team at work"
          fill
          className="object-cover"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-surface-dark/85" />
      <GradientBackground />
      <FloatingShapes />
      <div className="relative z-10 text-center py-24 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold font-heading text-white mb-4 tracking-tight">
          {headline || ctaContent.headline}
        </h2>
        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          {subtext || ctaContent.subtext}
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-10 py-4 rounded-full hover:bg-primary-dark transition-all duration-200 shadow-xl animate-cta-pulse text-lg font-heading"
        >
          {buttonText || ctaContent.button_text}
          <ArrowRight size={20} />
        </Link>
        <div className="mt-6">
          <a
            href={`tel:${company.phone}`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-lg"
          >
            <Phone size={18} />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
