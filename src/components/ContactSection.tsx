import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { CONTACT, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string;
}

const DRAFT_STORAGE_KEY = 'ak_script_inquiry_draft_v1';

interface DraftData {
  name: string;
  contact: string;
  service: string;
  details: string;
}

function loadDraft(): DraftData {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return { name: '', contact: '', service: SERVICES[0].title, details: '' };
    }
    const parsed = JSON.parse(raw) as Partial<DraftData>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      contact: typeof parsed.contact === 'string' ? parsed.contact : '',
      service:
        typeof parsed.service === 'string' && parsed.service
          ? parsed.service
          : SERVICES[0].title,
      details: typeof parsed.details === 'string' ? parsed.details : '',
    };
  } catch {
    return { name: '', contact: '', service: SERVICES[0].title, details: '' };
  }
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState(() => loadDraft().name);
  const [contact, setContact] = useState(() => loadDraft().contact);
  const [service, setService] = useState(() => loadDraft().service);
  const [details, setDetails] = useState(() => loadDraft().details);
  const [error, setError] = useState<string | null>(null);
  const [briefReady, setBriefReady] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setBriefReady(false);
    }
  }, [preselectedService]);

  useEffect(() => {
    try {
      const payload: DraftData = { name, contact, service, details };
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [name, contact, service, details]);

  const briefText = [
    `Hello ${CONTACT.brandName},`,
    `Name / Business: ${name.trim()}`,
    `Contact: ${contact.trim()}`,
    `Service Needed: ${service}`,
    `Requirements: ${details.trim()}`,
  ].join('\n');

  const encodedBrief = encodeURIComponent(briefText);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name or company name.');
      return;
    }

    const trimmedContact = contact.trim();
    const isPhone = /^\+?[\d\s-]{8,15}$/.test(trimmedContact);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    if (!isPhone && !isEmail) {
      setError('Please provide a valid phone number or email address.');
      return;
    }

    if (details.trim().length < 8) {
      setError('Please add a brief note describing what you want to build.');
      return;
    }

    setBriefReady(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-sm font-medium text-blue-700 mb-2">
                Start Your Project
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-tight text-slate-950 leading-[1.09] text-balance">
                Discuss Your Workflow Directly With Us.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-md">
                Send a short note about what your team currently tracks manually
                and we will reply within 24 hours with next steps and a written
                quote.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                  <a
                    href={CONTACT.phoneHref}
                    className="mt-0.5 block text-base font-semibold font-mono text-slate-950 hover:text-blue-700 tabular-nums"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[40px] px-3.5 text-xs font-semibold text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email</p>
                  <a
                    href={CONTACT.emailHref}
                    className="mt-0.5 block text-sm sm:text-base font-semibold text-slate-950 hover:text-blue-700 truncate"
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCopy(CONTACT.email, 'email')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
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

              <div className="py-4 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-500">YouTube</p>
                  <a
                    href={CONTACT.youtubeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-medium text-slate-900 hover:text-blue-700"
                  >
                    {CONTACT.youtubeHandle}
                  </a>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Instagram</p>
                  <a
                    href={CONTACT.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-medium text-slate-900 hover:text-blue-700"
                  >
                    {CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7 bg-ambient-light border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,23,42,0.04)]"
          >
            <AnimatePresence mode="wait">
              {briefReady ? (
                <motion.div
                  key="brief"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs font-medium text-blue-700 mb-1">
                      Brief Ready to Send
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      Choose How You Want to Send Your Inquiry
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Your message is formatted below. Send it directly on
                      WhatsApp, open it in your email app, or copy the text.
                    </p>
                  </div>

                  <pre className="p-4 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap font-mono leading-relaxed">
                    {briefText}
                  </pre>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`${CONTACT.whatsappHref}?text=${encodedBrief}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={`${CONTACT.emailHref}?subject=${encodeURIComponent(
                        `Project Inquiry: ${service}`
                      )}&body=${encodedBrief}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-slate-950 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {CONTACT.phoneCompact}</span>
                    </a>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleCopy(briefText, 'brief')}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedField === 'brief' ? (
                        <>
                          <Check className="w-4 h-4 text-blue-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => setBriefReady(false)}
                      className="min-h-[44px] px-2 text-sm font-medium text-slate-600 hover:text-slate-950 underline underline-offset-4 cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      Request a Project Quote
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Share your requirement below to prepare a direct brief for
                      WhatsApp or email.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-sm font-medium text-red-900"
                    >
                      Error: {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Your Name / Business Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="e.g. Rajesh Sharma, Apex Traders"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Phone Number or Email
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        value={contact}
                        onChange={(event) => setContact(event.target.value)}
                        placeholder="e.g. 9876543210 or name@company.com"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Primary Service Needed
                    </label>
                    <select
                      id="inquiry-service"
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.number} value={item.title}>
                          {item.number}. {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-details"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Workflow or Project Requirements
                    </label>
                    <textarea
                      id="inquiry-details"
                      rows={4}
                      value={details}
                      onChange={(event) => setDetails(event.target.value)}
                      placeholder="Briefly describe what your team currently tracks manually, key reports needed, or website goals."
                      className="w-full px-3.5 py-3 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 resize-y"
                      required
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Includes 6 months post-launch support · Replies within 24
                      hours
                    </span>
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <span>Prepare Project Brief</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
