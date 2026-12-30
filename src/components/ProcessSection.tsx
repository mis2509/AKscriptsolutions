import { motion } from 'framer-motion';
import { PROCESS_STEPS, STANDARDS } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-16 sm:py-20 lg:py-24 bg-ambient-dark text-slate-100 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10 sm:mb-12"
          >
            <p className="text-sm font-medium text-blue-400 mb-2">
              In-House Engineering Standards
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-white leading-[1.09] text-balance">
              Why Businesses Work With Us.
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-xl">
              Direct engineering accountability, transparent documentation, and
              complete ownership of everything we build.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {STANDARDS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  idx === STANDARDS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }
              >
                <SpotlightCard
                  spotColor="rgba(96, 165, 250, 0.16)"
                  className="glass-dark h-full rounded-xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <span className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                      {item.number}.
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white tracking-[0.01em]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="my-14 sm:my-16 lg:my-20 border-t border-white/10" />

        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-400 mb-2">
                Delivery Workflow
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-white leading-[1.09] text-balance">
                The Process — 6 Steps.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
              Every milestone is reviewed with your team before moving
              forward—from initial brief to six months of included support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard
                  spotColor="rgba(56, 189, 248, 0.14)"
                  className="glass-dark h-full p-6 sm:p-7 rounded-2xl transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                      <span className="font-mono text-xs font-medium text-sky-400 tabular-nums">
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white tracking-[0.01em] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
