import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Maximize2, Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  PAYMENT_MILESTONES,
  SUPPORT_PROMISES,
  UPI_INFO,
} from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

export function TermsSection() {
  const [copied, setCopied] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  useEffect(() => {
    if (!qrModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setQrModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [qrModalOpen]);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_INFO.upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="terms"
      className="py-16 sm:py-20 lg:py-24 bg-ambient-light border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-blue-700 mb-2">
            Payment Terms &amp; Support Structure
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-slate-950 leading-[1.09] text-balance">
            Simple Milestone Payments &amp; Direct Support.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-xl">
            Transparent payment terms tied directly to agreed delivery
            milestones, backed by 6 months of responsive post-launch support.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-light rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <div
            aria-label="Payment split: 30 to 50 percent advance and balance on delivery"
            className="w-full h-11 rounded-lg overflow-hidden flex text-xs sm:text-sm font-semibold text-white bg-slate-950"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-[40%] sm:w-[36%] bg-blue-700 flex items-center justify-center px-3 whitespace-nowrap"
            >
              30–50% advance
            </motion.div>
            <div className="flex-1 bg-slate-950 flex items-center justify-center px-3 whitespace-nowrap">
              Balance on delivery
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {PAYMENT_MILESTONES.map((milestone, index) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: 0.08 + index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col pt-4 border-t border-slate-200/90"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium tabular-nums text-blue-700">
                    0{index + 1}.
                  </span>
                  {milestone.isFinal && (
                    <span className="inline-flex items-center gap-1 font-medium text-blue-700">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Final</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  {milestone.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {milestone.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 pt-6 border-t border-slate-200/70 text-xs sm:text-sm text-slate-600">
            Large, ERP and CRM projects are built in phases, with a milestone
            payment per phase.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="glass-light h-full rounded-2xl p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1.5">
                  Instant Digital Payment
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                  Accepted Payment Methods
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Scan the QR code below using GPay, PhonePe, Paytm, or any UPI
                  app, or transfer directly using the UPI ID.
                </p>

                <div className="mt-6 pt-6 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 flex flex-col items-center">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setQrModalOpen(true)}
                      aria-label="Enlarge UPI payment QR code"
                      className="group relative bg-white p-3 rounded-xl border border-slate-200 hover:border-blue-400 transition-colors cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <QRCodeSVG
                        value={UPI_INFO.upiLink}
                        size={148}
                        level="M"
                        includeMargin={false}
                      />
                      <span className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 group-hover:text-blue-700">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tap to enlarge</span>
                      </span>
                    </motion.button>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div>
                      <p className="text-xs text-slate-500">Payee Name</p>
                      <p className="mt-0.5 text-base font-semibold text-slate-950">
                        {UPI_INFO.payeeName}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">UPI ID</p>
                      <div className="mt-1 flex items-center gap-2">
                        <code className="text-sm font-mono font-medium text-slate-950 bg-white px-3 py-2 rounded-lg border border-slate-200 truncate">
                          {UPI_INFO.upiId}
                        </code>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={handleCopyUpi}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-blue-700" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>

                    <a
                      href={UPI_INFO.upiLink}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Smartphone className="w-4 h-4 shrink-0" />
                      <span>Pay via UPI App</span>
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.48,
              delay: 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="glass-light h-full rounded-2xl p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1.5">
                  6 Months Included Support
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                  How Support Works After Delivery
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Straightforward direct access to the developer who built your
                  system—no call centers or confusing ticket queues.
                </p>

                <div className="mt-6 divide-y divide-slate-200/70">
                  {SUPPORT_PROMISES.map((promise) => (
                    <div
                      key={promise.step}
                      className="py-4 first:pt-2 last:pb-0 flex gap-4"
                    >
                      <span className="font-mono text-xs font-medium text-blue-700 tabular-nums pt-0.5 shrink-0">
                        {promise.step}.
                      </span>
                      <div>
                        <h4 className="text-base font-bold text-slate-950">
                          {promise.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          {promise.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="UPI QR Code"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setQrModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-slate-950">
                  Scan to Pay via UPI
                </h3>
                <button
                  type="button"
                  aria-label="Close QR modal"
                  onClick={() => setQrModalOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="inline-block p-4 bg-white rounded-xl border border-slate-200">
                <QRCodeSVG
                  value={UPI_INFO.upiLink}
                  size={220}
                  level="M"
                  includeMargin={false}
                />
              </div>

              <p className="mt-4 text-sm font-semibold text-slate-950">
                {UPI_INFO.payeeName}
              </p>
              <p className="mt-0.5 text-xs font-mono text-slate-600">
                {UPI_INFO.upiId}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
