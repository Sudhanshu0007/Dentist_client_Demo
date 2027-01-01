import { clinicConfig } from '../data/clinicConfig';

const FOOTER_LINKS = [
  { href: '#doctors', label: 'Doctors' },
  { href: '#rate-card', label: 'Treatments & Charges' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Visit Us' },
  { href: '#faq', label: 'FAQs' },
];

export default function Footer() {
  return (
    <footer className="bg-[#071930] text-white pt-14 pb-28 md:pb-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <span className="font-heading font-bold text-xl text-white tracking-tight">
              {clinicConfig.name}
            </span>
            <p className="text-sm text-sky-200/75 mt-1">{clinicConfig.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-sky-200/90">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200/60 text-center sm:text-left">
          <p>
            © {clinicConfig.copyrightYear} {clinicConfig.name}. All rights reserved. Reg. No:{' '}
            {clinicConfig.regNo}
          </p>
          <p>{clinicConfig.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
