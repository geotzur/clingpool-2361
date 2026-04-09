'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  label?: string;
}

export function BeforeAfterSlider({ before, after, label }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(100);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
  const hasSwept = useRef(false);

  useEffect(() => {
    if (inView && !hasSwept.current) {
      hasSwept.current = true;
      const start = performance.now();
      const duration = 1200;
      const from = 100, to = 50;
      const animate = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setPosition(from + (to - from) * eased);
        if (progress < 1) requestAnimationFrame(animate);
      };
      setTimeout(() => requestAnimationFrame(animate), 400);
    }
  }, [inView]);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  }, []);

  const setRefs = (el: HTMLDivElement | null) => {
    (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    ref(el);
  };

  return (
    <div
      className="relative select-none overflow-hidden rounded-2xl shadow-xl group"
      ref={setRefs}
      onMouseMove={(e) => dragging.current && updatePosition(e.clientX)}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
    >
      {/* AFTER image */}
      <div className="relative w-full aspect-[4/3]">
        <Image src={after} alt="After" fill className="object-cover" loading="lazy" />
        <span className="absolute bottom-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">After</span>
      </div>
      {/* BEFORE image — clipped */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <div className="relative w-full aspect-[4/3]" style={{ width: `${position > 0 ? (100 / position) * 100 : 100}%` }}>
          <Image src={before} alt="Before" fill className="object-cover" loading="lazy" />
        </div>
        <span className="absolute bottom-3 left-3 bg-slate-700 text-white text-xs font-bold px-3 py-1 rounded-full">Before</span>
      </div>
      {/* Drag handle */}
      <div
        className="absolute inset-y-0 flex items-center justify-center w-1 bg-white shadow-lg cursor-ew-resize z-10"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        onMouseDown={() => { dragging.current = true; }}
      >
        <div className="w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-primary">
          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
          </svg>
        </div>
      </div>
      {/* Hint */}
      <div className="absolute inset-x-0 bottom-1/2 flex justify-center pointer-events-none opacity-60 group-active:opacity-0 transition-opacity">
        <span className="bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">Drag to compare</span>
      </div>
    </div>
  );
}
