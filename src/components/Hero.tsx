import Image from 'next/image';
import Link from 'next/link';
import { Phone, Shield, Award, CheckCircle, Zap } from 'lucide-react';
import { GradientBackground } from './GradientBackground';
import { FloatingShapes } from './FloatingShapes';
import { company, homeContent, images } from '@/lib/data';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col overflow-hidden bg-surface-dark">
      {/* Background image */}
      {images.hero && (
        <Image
          src={images.hero}
          alt="ClingPool air duct cleaning"
          fill
          className="object-cover animate-ken-burns"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/90 via-surface-dark/70 to-transparent" />

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[120px] bg-primary" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[100px] bg-accent" />
        <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] rounded-full opacity-10 blur-[80px] bg-primary/60" />
      </div>
      <FloatingShapes />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-light text-sm font-semibold px-4 py-2 rounded-full mb-6 animate-fade-in border border-primary/30">
            <Zap size={14} className="text-accent" />
            {homeContent.hero.badge}
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight tracking-tight mb-4 animate-slide-up">
            {homeContent.hero.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-slate-300 text-xl leading-relaxed mb-8 animate-slide-up">
            {homeContent.hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-full hover:bg-primary-dark transition-all duration-200 shadow-xl animate-cta-pulse text-base font-heading"
            >
              {homeContent.hero.cta_primary}
            </Link>
            <a
              href={`tel:${company.phone}`}
              className="btn-outline justify-center"
            >
              <Phone size={18} />
              {homeContent.hero.cta_secondary}
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3">
            {company.certifications.map((cert) => (
              <span
                key={cert}
                className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white/90 text-sm px-3 py-1.5 rounded-full border border-white/20"
              >
                <CheckCircle size={13} className="text-green-400" />
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
