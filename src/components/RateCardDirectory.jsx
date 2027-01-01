import { useMemo, useState } from 'react';
import { Info, MessageCircle, Printer, Search, X } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

const LANGUAGE_TABS = [
  { id: 'en', label: 'English', isDevanagari: false },
  { id: 'mr', label: 'मराठी', isDevanagari: true },
  { id: 'hi', label: 'हिंदी', isDevanagari: true },
  { id: 'all', label: 'All 3', isDevanagari: false },
];

export default function RateCardDirectory({ onSelectService }) {
  const { rateCard } = clinicConfig;
  const [activeLang, setActiveLang] = useState('en');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rateCard.services.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.en.toLowerCase().includes(q) ||
        item.mr.toLowerCase().includes(q) ||
        item.hi.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, rateCard.services, searchQuery]);

  const renderServiceName = (item) => {
    if (activeLang === 'en') {
      return (
        <p className="font-heading font-semibold text-[#0B1F3A] text-base leading-snug">
          {item.en}
        </p>
      );
    }

    if (activeLang === 'mr') {
      return (
        <>
          <p className="font-devanagari font-semibold text-[#0B1F3A] text-base leading-snug">
            {item.mr}
          </p>
          <p className="text-xs text-slate-500 mt-1">{item.en}</p>
        </>
      );
    }

    if (activeLang === 'hi') {
      return (
        <>
          <p className="font-devanagari font-semibold text-[#0B1F3A] text-base leading-snug">
            {item.hi}
          </p>
          <p className="text-xs text-slate-500 mt-1">{item.en}</p>
        </>
      );
    }

    return (
      <div className="space-y-1.5">
        <p className="font-heading font-semibold text-[#0B1F3A] text-base leading-snug">
          {item.en}
        </p>
        <p className="font-devanagari text-sm text-blue-700 font-medium leading-relaxed">
          <span className="inline-block text-[10px] uppercase font-bold bg-sky-100 border border-sky-200 px-1.5 py-0.5 rounded mr-1.5 align-middle text-[#0B1F3A]">
            मराठी
          </span>
          {item.mr}
        </p>
        <p className="font-devanagari text-sm text-slate-600 leading-relaxed">
          <span className="inline-block text-[10px] uppercase font-bold bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded mr-1.5 align-middle text-slate-700">
            हिंदी
          </span>
          {item.hi}
        </p>
      </div>
    );
  };

  return (
    <section
      id="rate-card"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#F4F8FF] border-t border-white"
    >
      <div
        className="pointer-events-none absolute top-10 right-0 w-96 h-96 rounded-full bg-sky-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
            {rateCard.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
            {rateCard.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-devanagari">
            {rateCard.subtitle}
          </p>
          <p className="mt-2 text-xs text-slate-500">{rateCard.updatedLabel}</p>
        </Reveal>

        {/* Frosted Controls Panel */}
        <Reveal delay={60} className="print-hide">
          <div className="bg-white/75 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] border border-white mb-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Deep Ocean Blue Active Language Switcher Pills */}
              <div
                className="inline-grid grid-cols-4 sm:inline-flex items-center p-1.5 bg-[#EAF3FF] rounded-full border border-sky-200/70 w-full md:w-auto"
                role="tablist"
                aria-label="Rate Card Language"
              >
                {LANGUAGE_TABS.map((tab) => {
                  const isActive = activeLang === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLang(tab.id)}
                      className={`min-h-[42px] px-2.5 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 text-center whitespace-nowrap ${tab.isDevanagari ? 'font-devanagari' : ''
                        } ${isActive
                          ? 'bg-[#0B1F3A] text-white shadow-sm'
                          : 'text-[#0B1F3A]/70 hover:text-[#0B1F3A]'
                        }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Live Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search English / मराठी / हिंदी..."
                  aria-label="Search dental treatments"
                  className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-full border border-sky-200/80 bg-white text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/35 focus:border-sky-400 text-sm font-devanagari transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-[#0B1F3A] hover:bg-sky-50"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills (Sky-Blue Accents) + Print Rate Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-sky-900/10">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {rateCard.categories.map((category) => {
                  const isActive = activeCategory === category;
                  const label =
                    category === 'All' ? `All Services (${rateCard.services.length})` : category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 min-h-[42px] px-4 rounded-full text-xs sm:text-sm border transition-all duration-200 whitespace-nowrap ${
                        isActive
                          ? 'font-semibold bg-gradient-to-r from-sky-400 to-blue-500 text-[#071930] border-transparent shadow-sm shadow-sky-400/25'
                          : 'font-medium bg-white/90 text-[#0B1F3A]/75 border-sky-200/70 hover:border-sky-400/60 hover:text-[#0B1F3A]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="self-start sm:self-auto shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-full bg-white/90 hover:bg-[#0B1F3A] text-[#0B1F3A] hover:text-white border border-sky-200/80 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>Print Rate Card</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Empty State */}
        {filteredServices.length === 0 ? (
          <div className="bg-white/75 backdrop-blur-xl rounded-3xl border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] py-14 px-6 text-center">
            <p className="font-heading font-bold text-[#0B1F3A] text-lg">
              No matching treatments found.
            </p>
            <p className="text-sm text-slate-500 mt-1.5">
              Try clearing your search or selecting &quot;All Services&quot;.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Frosted Table View */}
            <div className="print-table hidden md:block bg-white/75 backdrop-blur-xl rounded-3xl shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] border border-white overflow-hidden">
              <div className="print-table-row grid grid-cols-12 gap-4 px-7 py-4 bg-[#EAF3FF]/90 border-b border-sky-200/60 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                <div className="col-span-5">Treatment / Service Name</div>
                <div className="col-span-3">Category</div>
                <div className="col-span-2 text-right">Standard Fee (₹)</div>
                <div className="print-hide-col col-span-2 text-right">Book</div>
              </div>

              <div className="divide-y divide-sky-900/5">
                {filteredServices.map((item) => {
                  const waLink = buildWhatsAppUrl(buildServiceInquiryMessage(item));
                  return (
                    <div
                      key={item.id}
                      className="print-table-row grid grid-cols-12 gap-4 px-7 py-4 items-center hover:bg-[#EAF3FF]/70 transition-colors duration-150"
                    >
                      <div className="col-span-5">{renderServiceName(item)}</div>
                      <div className="col-span-3">
                        <span className="inline-block text-xs font-medium text-[#0B1F3A] bg-sky-100/80 border border-sky-200/70 px-3 py-1 rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <div className="col-span-2 text-right">
                        <span className="font-heading font-bold text-[#0B1F3A] text-lg">
                          {item.fee}
                        </span>
                      </div>
                      <div className="print-hide-col col-span-2 flex justify-end">
                        {onSelectService ? (
                          <button
                            type="button"
                            onClick={() => onSelectService(item)}
                            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] bg-sky-100 hover:bg-[#0B1F3A] text-[#0B1F3A] hover:text-white font-semibold text-xs px-4 rounded-full transition-colors duration-200 whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>Inquire</span>
                          </button>
                        ) : (
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] bg-sky-100 hover:bg-[#0B1F3A] text-[#0B1F3A] hover:text-white font-semibold text-xs px-4 rounded-full transition-colors duration-200 whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>Inquire</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#EAF3FF]/70 px-7 py-4 border-t border-sky-200/60 flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2 font-medium">
                  <Info className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{rateCard.complianceNote}</span>
                </div>
                <span className="text-xs font-bold text-[#0B1F3A] shrink-0">
                  {rateCard.currencyNote}
                </span>
              </div>
            </div>

            {/* Mobile Stacked Frosted Glass Cards */}
            <div className="print-mobile-cards md:hidden space-y-3.5">
              {filteredServices.map((item) => {
                const waLink = buildWhatsAppUrl(buildServiceInquiryMessage(item));
                return (
                  <article
                    key={item.id}
                    className="bg-white/75 backdrop-blur-xl rounded-3xl p-5 border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] space-y-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block text-[11px] font-semibold text-[#0B1F3A] bg-sky-100/90 border border-sky-200/70 px-2.5 py-1 rounded-full">
                        {item.category}
                      </span>
                      <span className="font-heading font-bold text-[#0B1F3A] text-lg whitespace-nowrap">
                        {item.fee}
                      </span>
                    </div>

                    <div className="min-w-0 break-words">{renderServiceName(item)}</div>

                    {onSelectService ? (
                      <button
                        type="button"
                        onClick={() => onSelectService(item)}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0B1F3A] active:bg-sky-500 text-white font-semibold text-sm px-4 rounded-full transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Book / Inquire</span>
                      </button>
                    ) : (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0B1F3A] active:bg-sky-500 text-white font-semibold text-sm px-4 rounded-full transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>WhatsApp Inquiry</span>
                      </a>
                    )}
                  </article>
                );
              })}

              <div className="bg-white/75 backdrop-blur-xl rounded-2xl p-4 border border-white text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed shadow-[0_12px_40px_-12px_rgba(14,42,79,0.08)]">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0B1F3A]">{rateCard.complianceNote}</p>
                  <p className="font-bold text-blue-700 mt-1">{rateCard.currencyNote}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
