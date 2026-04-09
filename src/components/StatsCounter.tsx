'use client';
import { useInView } from 'react-intersection-observer';
import { useMotionValue, useSpring, useTransform, motion } from 'framer-motion';
import { useEffect } from 'react';
import { StaggerContainer, StaggerItem } from './StaggerContainer';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [ref, inView] = useInView({ triggerOnce: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (v) => Math.round(v) + suffix);
  useEffect(() => {
    if (inView) motionValue.set(target);
  }, [inView, motionValue, target]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

interface Stat {
  value: string;
  label: string;
}

export function StatsCounter({ stats }: { stats: Stat[] }) {
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
        <StaggerContainer>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => {
              const numericPart = parseFloat(stat.value.replace(/[^0-9.]/g, ''));
              const suffix = stat.value.replace(/[0-9.]/g, '');
              return (
                <StaggerItem key={i}>
                  <div className="flex flex-col items-center">
                    <div className="text-3xl md:text-4xl font-extrabold font-heading text-primary mb-1">
                      {isNaN(numericPart) ? stat.value : (
                        <AnimatedCounter target={numericPart} suffix={suffix} />
                      )}
                    </div>
                    <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>
    </div>
  );
}
