import { ArrowUpRight } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import { buildDoctorBookingMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function DoctorsSection({ onBookDoctor }) {
  const { doctorsSection, doctors } = clinicConfig;

  return (
    <section
      id="doctors"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#EAF3FF]"
    >
      {/* Soft Ambient Blue Radial Gradient Meshes */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-sky-200/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 w-[30rem] h-[30rem] rounded-full bg-blue-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
            {doctorsSection.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
            {doctorsSection.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {doctorsSection.subtitle}
          </p>
        </Reveal>

        {/* Frosted Ice Glass Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {doctors.map((doctor, idx) => {
            const waLink = buildWhatsAppUrl(buildDoctorBookingMessage(doctor));
            return (
              <Reveal key={doctor.id} delay={idx * 80} className="h-full">
                <article className="h-full bg-white/75 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] hover:shadow-[0_22px_48px_-16px_rgba(14,42,79,0.2)] hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                  <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-sky-100/70 mb-5">
                    <img
                      src={doctor.image}
                      alt={doctor.alt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = doctor.fallback;
                      }}
                    />
                  </div>

                  <div className="px-1 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center text-[11px] font-semibold text-[#0B1F3A] bg-sky-100/90 border border-sky-200/80 px-3 py-1 rounded-full mb-2.5">
                        {doctor.experience}
                      </span>

                      <h3 className="font-heading text-xl font-bold text-[#0B1F3A] leading-snug">
                        {doctor.name}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 mt-1 leading-relaxed">
                        {doctor.qualification}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{doctor.bio}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-sky-900/10">
                      {onBookDoctor ? (
                        <button
                          type="button"
                          onClick={() => onBookDoctor(doctor)}
                          className="w-full inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 rounded-full bg-[#0B1F3A] hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 text-white hover:text-[#071930] text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                        >
                          <span>Book with {doctor.shortName}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </button>
                      ) : (
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 rounded-full bg-[#0B1F3A] hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 text-white hover:text-[#071930] text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                        >
                          <span>Book with {doctor.shortName}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
