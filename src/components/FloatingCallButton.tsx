'use client';
import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { company } from '@/lib/data';

export function FloatingCallButton() {
  const [bounce, setBounce] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBounce(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href={`tel:${company.phone}`}
      className={`fixed bottom-6 right-6 z-40 md:hidden bg-primary text-white rounded-full shadow-2xl px-5 py-3 flex items-center gap-2 font-semibold text-sm ${bounce ? 'animate-bounce' : ''}`}
    >
      <Phone size={18} />
      Call Now
    </a>
  );
}
