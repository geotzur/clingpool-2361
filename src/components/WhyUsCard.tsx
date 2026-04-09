import { ShieldCheck, Award, FileText, Star, type LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Award,
  FileText,
  Star,
};

interface WhyUsCardProps {
  title: string;
  description: string;
  icon: string;
}

export function WhyUsCard({ title, description, icon }: WhyUsCardProps) {
  const Icon = iconMap[icon] || ShieldCheck;
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
        <Icon size={24} className="text-primary" />
      </div>
      <h3 className="text-xl font-bold font-heading text-surface-dark mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
