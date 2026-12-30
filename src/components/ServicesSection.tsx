import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Workflow } from 'lucide-react';
import {
  IMAGES,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const BENTO_SPAN_MAP: Record<string, string> = {
  '01': 'md:col-span-6 lg:col-span-7',
  '09': 'md:col-span-6 lg:col-span-5',
  '07': 'md:col-span-6 lg:col-span-5',
  '02': 'md:col-span-3 lg:col-span-4',
  '04': 'md:col-span-3 lg:col-span-3',
  '03': 'md:col-span-2 lg:col-span-4',
  '05': 'md:col-span-2 lg:col-span-4',
  '06': 'md:col-span-2 lg:col-span-4',
  '08': 'md:col-span-3 lg:col-span-3',
  '10': 'md:col-span-3 lg:col-span-3',
  '11': 'md:col-span-3 lg:col-span-3',
  '12': 'md:col-span-3 lg:col-span-3',
};

const AUTOMATION_FLOW = [
  { label: 'Google Sheets', role: 'Input' },
  { label: 'Apps Script', role: 'Trigger' },
  { label: 'PDF Invoice', role: 'Output' },
  { label: 'Gmail Alert', role: 'Dispatch' },
];

const SPARKLINE_BARS = [42, 58, 49, 71, 64, 84, 78, 96];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const getSpanClass = (serviceNumber: string) => {
    if (activeCategory === 'all') {
      return BENTO_SPAN_MAP[serviceNumber] ?? 'md:col-span-3 lg:col-span-4';
    }
    return visibleServices.length === 3
      ? 'md:col-span-3 lg:col-span-4'
      : 'md:col-span-3 lg:col-span-6';
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 bg-ambient-light border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 mb-2">
              12 Core Capabilities · Custom Engineered
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-slate-950 leading-[1.09] text-balance">
              Systems Designed for Daily Operations, Not Generic Templates.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-xl">
              From shop-floor gate pass trackers and billing engines to Apps
              Script automations and company websites, every module is built
              around your exact data flow.
            </p>
          </div>

          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex items-center gap-1 p-1.5 glass-light rounded-xl min-w-max"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative min-h-[38px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-filter-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-slate-950 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, index) => {
              const spanClass = getSpanClass(service.number);
              const isWebsiteHeroTile =
                activeCategory === 'all' && service.number === '01';
              const isAutomationTile =
                activeCategory === 'all' && service.number === '09';
              const isDashboardTile =
                activeCategory === 'all' && service.number === '07';
              const isInventoryTile =
                activeCategory === 'all' && service.number === '02';

              if (isWebsiteHeroTile) {
                return (
                  <motion.div
                    key={service.number}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`${spanClass}`}
                  >
                    <SpotlightCard
                      as="article"
                      spotColor="rgba(59, 130, 246, 0.22)"
                      className="group h-full min-h-[290px] rounded-2xl border border-slate-800 bg-slate-950 text-white"
                    >
                      {!failedImages['hero-bento'] && (
                        <img
                          src={IMAGES.heroStudio}
                          alt="Modern software studio workstation running custom web application"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              'hero-bento': true,
                            }))
                          }
                          className="absolute inset-0 w-full h-full object-cover opacity-38 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/40" />

                      <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-4 text-xs text-blue-300">
                          <span className="font-mono font-medium tabular-nums">
                            {service.number}.
                          </span>
                          <span>{service.categoryLabel}</span>
                        </div>

                        <div className="mt-12">
                          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                            {service.title}
                          </h3>
                          <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                            {service.summary}
                          </p>

                          <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                            <span className="text-xs text-slate-300 truncate">
                              {service.deliverables}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectService(service.title)}
                              className="inline-flex items-center gap-1.5 min-h-[38px] text-xs sm:text-sm font-semibold text-blue-300 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>Inquire</span>
                              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              }

              if (isAutomationTile) {
                return (
                  <motion.div
                    key={service.number}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={spanClass}
                  >
                    <SpotlightCard
                      as="article"
                      spotColor="rgba(56, 189, 248, 0.2)"
                      className="group h-full min-h-[290px] rounded-2xl bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 text-white border border-blue-500/25 p-6 sm:p-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 text-xs text-sky-300">
                          <span className="font-mono font-medium tabular-nums">
                            {service.number}.
                          </span>
                          <span>{service.categoryLabel}</span>
                        </div>

                        <div className="mt-4 flex items-center gap-2.5">
                          <Workflow className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                            {service.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                          {service.summary}
                        </p>

                        <div className="mt-6 grid grid-cols-2 gap-2">
                          {AUTOMATION_FLOW.map((node, idx) => (
                            <div
                              key={node.label}
                              className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/6 border border-white/10"
                            >
                              <div className="min-w-0">
                                <p className="text-[11px] font-mono text-sky-300">
                                  0{idx + 1}. {node.role}
                                </p>
                                <p className="text-xs font-semibold text-white truncate">
                                  {node.label}
                                </p>
                              </div>
                              {idx < AUTOMATION_FLOW.length - 1 && (
                                <ArrowRight
                                  className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-1"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between gap-4">
                        <span className="text-xs text-slate-300 truncate">
                          {service.deliverables}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className="inline-flex items-center gap-1 min-h-[36px] text-xs sm:text-sm font-semibold text-sky-300 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={service.number}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.035, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={spanClass}
                >
                  <SpotlightCard
                    as="article"
                    className="group h-full rounded-2xl glass-light hover:border-blue-300/80 transition-colors duration-200 p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                        <span className="font-mono font-medium tabular-nums text-blue-700">
                          {service.number}.
                        </span>
                        <span className="truncate">{service.categoryLabel}</span>
                      </div>

                      <h3 className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>

                      {isDashboardTile && (
                        <div className="mt-5 p-4 rounded-xl bg-slate-950/[0.035] border border-slate-200/80">
                          <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                            <span>Dispatch &amp; Revenue Rhythm</span>
                            <span className="font-mono text-blue-700 tabular-nums">
                              Monthly View
                            </span>
                          </div>
                          <div className="h-16 flex items-end gap-1.5" aria-hidden="true">
                            {SPARKLINE_BARS.map((height, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={{
                                  duration: 0.45,
                                  delay: idx * 0.04,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                style={{
                                  height: `${height}%`,
                                  transformOrigin: 'bottom',
                                }}
                                className={`flex-1 rounded-t-sm ${
                                  idx === SPARKLINE_BARS.length - 1
                                    ? 'bg-blue-700'
                                    : idx >= 5
                                      ? 'bg-blue-500/75'
                                      : 'bg-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {isInventoryTile && !failedImages['inv-bento'] && (
                        <div className="mt-5 aspect-[16/7] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                          <img
                            src={IMAGES.inventoryWarehouse}
                            alt="Warehouse inventory management for raw steel coils"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                'inv-bento': true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500 truncate">
                        {service.deliverables}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="inline-flex items-center gap-1 min-h-[36px] text-xs sm:text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
