import { CONTACT } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-slate-50 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-950 whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <BrandMark />
            <span>{CONTACT.brandName}</span>
          </a>
          <p className="mt-2 text-xs text-slate-500">
            Custom Business Software · Apps Script Automation · Web Development
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600"
        >
          <a href="#services" className="hover:text-slate-950 transition-colors">
            Services
          </a>
          <a href="#clients" className="hover:text-slate-950 transition-colors">
            Clients
          </a>
          <a href="#process" className="hover:text-slate-950 transition-colors">
            Process
          </a>
          <a href="#terms" className="hover:text-slate-950 transition-colors">
            Terms
          </a>
          <a href="#contact" className="hover:text-slate-950 transition-colors">
            Contact
          </a>
        </nav>

        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <a
            href={CONTACT.phoneHref}
            className="font-mono hover:text-slate-950 tabular-nums"
          >
            {CONTACT.phoneDisplay}
          </a>
          <span aria-hidden="true">·</span>
          <a href={CONTACT.emailHref} className="hover:text-slate-950">
            {CONTACT.email}
          </a>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()} {CONTACT.brandName}</span>
        </div>
      </div>
    </footer>
  );
}
