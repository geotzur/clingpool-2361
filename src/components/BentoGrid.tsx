'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, FileText, Star, Clock, Users } from 'lucide-react';

const bentoItems = [
  {
    title: 'NADCA Certified Experts',
    description: 'Every technician holds NADCA certification — the gold standard in duct cleaning.',
    icon: Award,
    className: 'md:col-span-2',
    bg: 'glass-light',
  },
  {
    title: '4.9 Star Rating',
    description: 'Hundreds of verified 5-star reviews across California.',
    icon: Star,
    className: 'md:row-span-2',
    bg: 'bg-primary text-white',
  },
  {
    title: 'Same-Week Scheduling',
    description: 'We fit around your schedule, including weekends.',
    icon: Clock,
    className: '',
    bg: 'bg-surface border border-slate-200',
  },
  {
    title: 'Licensed & Fully Insured',
    description: 'Full liability coverage, California licensed.',
    icon: ShieldCheck,
    className: '',
    bg: 'glass-light',
  },
  {
    title: '8,000+ Jobs Completed',
    description: 'Trusted by homeowners across the entire state.',
    icon: Users,
    className: '',
    bg: 'bg-surface border border-slate-200',
  },
  {
    title: 'Free Estimates',
    description: 'Clear pricing before work begins. No hidden fees.',
    icon: FileText,
    className: '',
    bg: 'glass-light',
  },
];

export function BentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[180px]">
      {bentoItems.map((item, i) => {
        const Icon = item.icon;
        const isDark = item.bg.includes('bg-primary');
        return (
          <motion.div
            key={i}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`rounded-3xl p-6 md:p-8 flex flex-col justify-between ${item.className} ${item.bg}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${isDark ? 'bg-white/20' : 'bg-primary/10'}`}>
              <Icon size={20} className={isDark ? 'text-white' : 'text-primary'} />
            </div>
            <div>
              <h3 className={`text-lg font-bold font-heading mb-1 ${isDark ? 'text-white' : 'text-surface-dark'}`}>
                {item.title}
              </h3>
              <p className={`text-sm ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
