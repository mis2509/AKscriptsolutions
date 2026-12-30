import { motion, useScroll, useSpring } from 'framer-motion';

interface KineticHeadlineProps {
  text: string;
  className?: string;
  delay?: number;
}

export function KineticHeadline({
  text,
  className = '',
  delay = 0.08,
}: KineticHeadlineProps) {
  const words = text.split(' ');

  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em] last:mr-0"
        >
          <motion.span
            initial={{ y: '108%', opacity: 0.2 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: delay + index * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-500 z-[60] pointer-events-none"
    />
  );
}

const MARQUEE_ITEMS = [
  'Custom Business Websites',
  'Store Inventory ERP',
  'Google Apps Script Automation',
  'GST Invoice & Billing',
  'Executive Dashboards',
  'CRM & Sales Pipelines',
  'Gate Pass & Daily In/Out',
  'FMS Stage Tracking',
  'HR & Payroll Systems',
  'Project Management Tools',
];

export function CapabilitiesMarquee() {
  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core studio capabilities"
      className="marquee-wrapper relative overflow-hidden bg-slate-950 border-y border-white/10 py-4 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-950 to-transparent z-10" />

      <div className="marquee-track flex items-center gap-8 sm:gap-12">
        {sequence.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 sm:gap-12 shrink-0"
          >
            <span
              className="text-sm sm:text-base font-semibold tracking-tight text-slate-200 whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {label}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rotate-45 bg-blue-500/80 shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
