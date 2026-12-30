import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowRight, Layers, Minimize2 } from 'lucide-react';
import { COMMITMENTS } from '../data/siteData';
import { Hero3DCanvas } from './Hero3DCanvas';
import { CapabilitiesMarquee, KineticHeadline } from './KineticText';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [exploded, setExploded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollYProgress]);

  return (
    <>
      <section
        ref={sectionRef}
        id="top"
        className="relative overflow-hidden bg-ambient-dark text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.22) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 62% 45%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 62% 45%, #000 35%, transparent 100%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col justify-between z-10">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm font-medium text-blue-400 mb-5"
                >
                  Custom Software Studio · Web &amp; Workspace Automation
                </motion.p>

                <KineticHeadline
                  text="Software Built Around How Your Business Actually Runs."
                  className="text-[clamp(2.2rem,4.6vw,4.1rem)] font-extrabold tracking-tight text-white leading-[1.03] text-balance"
                />

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.36,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
                >
                  AK Script Solution engineers custom websites, inventory
                  systems, invoicing tools, executive dashboards, CRM pipelines,
                  and Google Apps Script automations—built in-house with full
                  code ownership.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.46,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onRequestQuote}
                  className="group inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_30px_rgba(37,99,235,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span>Request Project Quote</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                </motion.button>

                <a
                  href="#clients"
                  className="inline-flex items-center justify-center sm:justify-start min-h-[44px] text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 underline decoration-white/30 underline-offset-4 hover:decoration-blue-400"
                >
                  View Client Systems
                </a>
              </motion.div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative w-full h-[320px] sm:h-[410px] lg:h-[500px] rounded-2xl overflow-hidden border border-white/10 bg-[#060B16]/40">
                <Hero3DCanvas
                  exploded={exploded}
                  scrollProgressRef={scrollProgressRef}
                />

                <div className="absolute inset-x-0 bottom-4 flex items-center justify-between px-4 pointer-events-none">
                  <span className="text-xs font-mono text-slate-300 bg-slate-950/85 border border-white/12 px-3 py-1.5 rounded-lg">
                    Web · Automation · Database
                  </span>

                  <button
                    type="button"
                    onClick={() => setExploded((prev) => !prev)}
                    className="pointer-events-auto inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 text-xs font-semibold text-white bg-slate-900/92 hover:bg-blue-700 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    {exploded ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Assemble Stack</span>
                      </>
                    ) : (
                      <>
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>Explode Layers</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {COMMITMENTS.map((item) => (
              <div
                key={item.label}
                className="glass-dark rounded-xl p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.metric}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-300 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <CapabilitiesMarquee />
    </>
  );
}
