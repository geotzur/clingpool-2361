import { GradientBackground } from './GradientBackground';
import { company } from '@/lib/data';

export function SplitSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[400px]">
      {/* Problem side */}
      <div className="bg-surface-dark text-white p-12 md:p-20 flex flex-col justify-center">
        <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">The Problem</span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading leading-tight mb-6">
          Most duct cleaning companies cut corners.<br />
          <span className="text-accent">Yours shouldn&apos;t.</span>
        </h2>
        <ul className="space-y-3 text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5">✗</span>
            <span>Unlicensed contractors with no insurance</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5">✗</span>
            <span>Hidden fees added after the job</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5">✗</span>
            <span>Ineffective shop-vac cleanings called &ldquo;professional&rdquo;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5">✗</span>
            <span>No before-and-after documentation</span>
          </li>
        </ul>
      </div>
      {/* Solution side */}
      <div className="bg-white p-12 md:p-20 flex flex-col justify-center relative overflow-hidden">
        <GradientBackground />
        <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 relative z-10">Our Difference</span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-heading leading-tight mb-6 relative z-10">
          Transparent. Licensed. <span className="text-primary">Guaranteed.</span>
        </h2>
        <ul className="space-y-3 text-slate-700 relative z-10">
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Licensed &amp; insured in {company.state_full}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Upfront pricing, no surprises</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>100% satisfaction guarantee</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>NADCA-certified truck-mounted equipment</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
