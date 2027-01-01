import { useMemo } from 'react';
import { Car, ExternalLink, MapPin } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import Reveal from './Reveal';

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function getClinicStatus(schedule) {
  const now = new Date();
  const day = now.getDay();
  const nowMins = now.getHours() * 60 + now.getMinutes();

  if (!schedule.openDays || !schedule.windows || !schedule.openDays.includes(day)) {
    return {
      isOpen: false,
      label: `${schedule.sundayLabel} · ${schedule.sundayNote}`,
    };
  }

  for (const w of schedule.windows) {
    const start = toMinutes(w.open);
    const end = toMinutes(w.close);
    if (nowMins >= start && nowMins < end) {
      return {
        isOpen: true,
        label: `Open now · Until ${w.closeLabel}`,
      };
    }
    if (nowMins < start) {
      return {
        isOpen: false,
        label: `Closed · Opens at ${w.openLabel}`,
      };
    }
  }

  const firstWindow = schedule.windows[0];
  return {
    isOpen: false,
    label: `Closed · Opens ${firstWindow.openLabel}`,
  };
}

export default function ClinicLocation() {
  const { address, schedule } = clinicConfig;
  const status = useMemo(() => getClinicStatus(schedule), [schedule]);

  return (
    <section
      id="location"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#EAF3FF] border-t border-white/70"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Frosted Address & Hours Card */}
          <Reveal className="lg:col-span-5 space-y-5 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
                Visit Us
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight">
                Location &amp; Clinic Hours
              </h2>
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-sm text-xs font-semibold text-[#0B1F3A]">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    status.isOpen ? 'bg-sky-500 animate-pulse' : 'bg-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{status.label}</span>
              </div>
            </div>

            <div className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-7 border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#0B1F3A] text-sky-300 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-[#0B1F3A] text-lg">
                    {clinicConfig.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {address.lines.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < address.lines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                  <p className="text-xs font-semibold text-blue-700 mt-2.5 flex items-center gap-1.5">
                    <Car className="w-4 h-4 shrink-0" />
                    <span>{address.parkingNote}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-900/10 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-slate-600">{schedule.weekdaysLabel}</span>
                  <span className="font-semibold text-[#0B1F3A] text-right">
                    {schedule.weekdaysHours.map((slot, index) => (
                      <span key={slot}>
                        {slot}
                        {index < schedule.weekdaysHours.length - 1 && <br />}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pt-1">
                  <span className="font-medium text-slate-600">{schedule.sundayLabel}</span>
                  <span className="font-semibold text-blue-700 text-right">
                    {schedule.sundayNote}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-900/10 text-xs text-slate-600 space-y-1">
                <p>
                  <strong className="text-[#0B1F3A]">Clinic Reg. No:</strong> {clinicConfig.regNo}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Phone / WhatsApp:</strong>{' '}
                  <a
                    href={clinicConfig.phoneHref}
                    className="text-blue-700 font-semibold hover:underline"
                  >
                    {clinicConfig.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Frosted Map Frame Card */}
          <Reveal delay={80} className="lg:col-span-7 flex flex-col min-w-0">
            <div className="bg-white/75 backdrop-blur-xl rounded-3xl p-3 border border-white shadow-[0_12px_40px_-12px_rgba(14,42,79,0.12)] flex-1 flex flex-col min-h-[320px] sm:min-h-[380px]">
              <iframe
                title={`${clinicConfig.name} Location Map`}
                src={clinicConfig.googleMapsEmbedUrl}
                className="w-full flex-1 rounded-2xl border-0 min-h-[260px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pt-3 px-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>{address.landmark}</span>
                <a
                  href={clinicConfig.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[40px] font-bold text-[#0B1F3A] hover:text-blue-700 transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
