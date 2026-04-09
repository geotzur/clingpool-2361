import { Star, Shield, Award, CheckCircle } from 'lucide-react';
import { company } from '@/lib/data';

const items = [
  { icon: Star, text: '4.9/5 on Google', sub: '8,000+ Jobs' },
  { icon: Shield, text: 'Licensed & Insured', sub: 'Fully Bonded' },
  { icon: Award, text: 'NADCA Certified', sub: 'Industry Standard' },
  { icon: CheckCircle, text: '100% Satisfaction', sub: 'Guaranteed' },
];

export function SocialProofStrip() {
  return (
    <div className="py-6 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 md:gap-0">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-surface-dark text-sm font-heading">{item.text}</p>
                  <p className="text-slate-500 text-xs">{item.sub}</p>
                </div>
                {i < items.length - 1 && (
                  <div className="hidden md:block w-px h-8 bg-slate-200 ml-6" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
