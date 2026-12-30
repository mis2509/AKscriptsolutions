import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Building2, Check, Globe } from 'lucide-react';
import { IMAGES, PASHUPATI_MODULES } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

export function ClientsSection() {
  const [activeId, setActiveId] = useState(PASHUPATI_MODULES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  const activeModule =
    PASHUPATI_MODULES.find((item) => item.id === activeId) ?? PASHUPATI_MODULES[0];

  const handleImgError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="clients"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <p className="text-sm font-medium text-blue-700 mb-2">
            Our Clients · Proven Production Deployments
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-slate-950 leading-[1.09] text-balance">
            Businesses That Run On Our Software.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-xl">
            Real industrial operations and customer-facing organizations powered
            daily by software built at AK Script Solution.
          </p>
        </motion.div>

        <motion.div
          ref={showcaseRef}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 shadow-[0_14px_45px_rgba(15,23,42,0.06)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[480px] bg-slate-950 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  {failedImages[activeModule.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-slate-900">
                      <Building2 className="w-10 h-10 text-blue-400 mb-3" />
                      <p className="text-lg font-bold">{activeModule.name}</p>
                      <p className="mt-1 text-sm text-slate-300">Pashupati Metallics</p>
                    </div>
                  ) : (
                    <motion.img
                      style={{ y: imageParallaxY }}
                      src={activeModule.imageSrc}
                      alt={activeModule.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImgError(activeModule.id)}
                      className="w-full h-[112%] -top-[6%] relative object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent p-5 sm:p-6 text-white">
                <p className="text-xs font-medium text-blue-300">
                  Client 01 · Pashupati Metallics
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight leading-tight">
                  {activeModule.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-200">
                  {activeModule.area}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-950">
                      8 Deployed Operational Systems
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Select any system below to inspect its workflow and preview.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    08 Live
                  </span>
                </div>

                <div className="-mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar sm:overflow-visible mt-5">
                  <div
                    role="tablist"
                    aria-label="Pashupati Metallics software modules"
                    className="flex sm:grid sm:grid-cols-2 gap-2.5 min-w-max sm:min-w-0"
                  >
                    {PASHUPATI_MODULES.map((module, index) => {
                      const isActive = module.id === activeModule.id;
                      return (
                        <button
                          key={module.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveId(module.id)}
                          className={`relative text-left min-h-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer whitespace-nowrap sm:whitespace-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                            isActive
                              ? 'text-white border-slate-950'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="client-module-active"
                              transition={{
                                type: 'spring',
                                stiffness: 420,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-[11px] bg-slate-950"
                            />
                          )}
                          <span className="relative z-10 truncate">
                            {module.name}
                          </span>
                          <span
                            className={`relative z-10 font-mono text-xs tabular-nums shrink-0 ${
                              isActive ? 'text-blue-300' : 'text-slate-400'
                            }`}
                          >
                            0{index + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200 min-h-[144px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="text-lg font-bold text-slate-950">
                        {activeModule.name}
                      </h5>
                      <span className="text-xs font-medium text-blue-700">
                        {activeModule.area}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {activeModule.purpose}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeModule.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <SpotlightCard className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-[0_10px_35px_rgba(15,23,42,0.045)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between order-2 lg:order-1">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-medium text-blue-700">
                        Client 02 · Corporate Web Presence
                      </p>
                      <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                        GOODWILL VTC
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-slate-600">
                      Developed Website
                    </span>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    Designed and developed a clean, fast-loading official website
                    for Goodwill Vocational Training Center (GOODWILL VTC)
                    featuring diploma course programs, eligibility clarity, and
                    direct admission inquiry flows.
                  </p>
                </div>

                <dl className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <dt className="text-xs text-slate-500">Deliverable</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">
                      Official Website
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Engineering</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">
                      Mobile-First Layout
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Ownership</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-950">
                      100% Client-Owned
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-6 bg-ambient-light p-5 sm:p-8 flex items-center justify-center order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-slate-200">
                <div className="w-full max-w-[520px] rounded-xl border border-slate-300/90 bg-white overflow-hidden shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex-1 text-center text-xs text-slate-500 font-mono truncate">
                      Goodwill Vocational Training Center
                    </div>
                    <Globe
                      className="w-3.5 h-3.5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                    {failedImages['goodwill-vtc'] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white">
                        <Globe className="w-8 h-8 text-blue-400 mb-2" />
                        <p className="text-sm font-semibold">GOODWILL VTC Website</p>
                      </div>
                    ) : (
                      <img
                        src={IMAGES.goodwillVtc}
                        alt="Modern vocational training center computer lab featured for GOODWILL VTC"
                        referrerPolicy="no-referrer"
                        onError={() => handleImgError('goodwill-vtc')}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
