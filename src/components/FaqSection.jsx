import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function FaqSection() {
  const { faqSection, faqs } = clinicConfig;
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const generalQuestionUrl = buildWhatsAppUrl(
    `Hello ${clinicConfig.name}, I have a quick question about dental treatments and appointments.`
  );

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-[#F4F8FF] border-t border-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
            {faqSection.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
            {faqSection.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {faqSection.subtitle}
          </p>
        </Reveal>

        <div className="space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 40}>
                <div
                  className={`rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                      ? 'bg-white/90 border-sky-200 shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)]'
                      : 'bg-white/70 border-white shadow-[0_8px_28px_-14px_rgba(14,42,79,0.08)] hover:bg-white/85'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full min-h-[58px] px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-heading font-semibold text-sm sm:text-base text-[#0B1F3A] leading-snug">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#0B1F3A] text-sky-300 rotate-180'
                            : 'bg-sky-100 text-[#0B1F3A]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-7 pb-5 pt-0 text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 bg-gradient-to-r from-[#071930] to-[#133B6E] rounded-3xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-[0_18px_40px_-16px_rgba(7,25,48,0.4)]">
            <p className="text-sm font-medium text-sky-100">
              Have another question? Message our reception team directly on WhatsApp.
            </p>
            <a
              href={generalQuestionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 min-h-[46px] bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] font-semibold text-sm px-6 rounded-full shadow-lg shadow-sky-400/20 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
