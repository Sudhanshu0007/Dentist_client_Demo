import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Send,
  UserRound,
} from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';
import { buildAppointmentMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

function buildUpcomingDays() {
  const days = [];
  const base = new Date();
  for (let i = 0; i < 4; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const shortDate = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    const weekday = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekday;
    days.push({ iso, label, sublabel: shortDate });
  }
  return days;
}

function getFormattedCurrentTime() {
  try {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '10:30 AM';
  }
}

const STEPS = [
  { id: 1, title: 'Treatment' },
  { id: 2, title: 'Day & Slot' },
  { id: 3, title: 'Confirm' },
];

function MessagePreviewCard({ previewMessage, previewTime }) {
  const { booking } = clinicConfig;
  return (
    <div className="rounded-3xl overflow-hidden bg-[#F0F7FF] text-[#0B1F3A] border border-white/40 shadow-[0_24px_60px_-20px_rgba(4,12,28,0.55)]">
      {/* Crisp Deep Navy Header Bar */}
      <div className="bg-[#0B1F3A] text-white px-4 py-3.5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-[#071930] flex items-center justify-center font-heading font-bold text-sm shrink-0">
          {clinicConfig.shortCode}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-tight truncate text-white">
            {clinicConfig.name}
          </p>
          <p className="text-[11px] text-sky-200/80">{booking.previewStatus}</p>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-sky-200 bg-white/10 px-2.5 py-0.5 rounded-full font-semibold shrink-0">
          {booking.previewLabel}
        </span>
      </div>

      {/* High-Contrast Light Chat Area */}
      <div className="chat-pattern p-4 sm:p-5 min-h-[250px] flex flex-col justify-between bg-[#F0F7FF]">
        <div className="self-center bg-white text-[#0B1F3A] text-[11px] font-medium px-3 py-1 rounded-full shadow-sm border border-sky-100 mb-3">
          {booking.previewChip}
        </div>

        <div className="self-end max-w-[96%] bg-white text-slate-800 rounded-2xl rounded-tr-sm px-3.5 sm:px-4 py-3 shadow-sm border border-sky-100">
          <pre className="font-body text-xs sm:text-[13px] whitespace-pre-wrap break-words leading-relaxed text-slate-800">
            {previewMessage}
          </pre>
          <div className="flex items-center justify-end gap-1 mt-1.5 text-[10px] text-slate-500">
            <span>{previewTime}</span>
            <svg
              className="w-3.5 h-3.5 text-sky-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 7 17l-5-5" />
              <path d="m22 10-7.5 7.5L13 16" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WhatsAppBooking({ bookingRequest }) {
  const { booking, rateCard, doctors, timeSlotGroups } = clinicConfig;
  const upcomingDays = useMemo(() => buildUpcomingDays(), []);
  const firstService = rateCard.services[0];

  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(firstService.id);
  const [doctor, setDoctor] = useState('Any Available Doctor');
  const [preferredDate, setPreferredDate] = useState(upcomingDays[1]?.iso ?? upcomingDays[0].iso);
  const [selectedSlotId, setSelectedSlotId] = useState(timeSlotGroups[0].id);
  const [patientName, setPatientName] = useState('');
  const [nameError, setNameError] = useState('');
  const [previewTime] = useState(() => getFormattedCurrentTime());
  const [showStatus, setShowStatus] = useState(false);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    if (!bookingRequest) return;
    if (bookingRequest.serviceId) {
      setSelectedServiceId(bookingRequest.serviceId);
    }
    if (bookingRequest.doctor) {
      setDoctor(bookingRequest.doctor);
    }
    if (bookingRequest.step) {
      setStep(bookingRequest.step);
    }
  }, [bookingRequest]);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const selectedService =
    rateCard.services.find((s) => s.id === selectedServiceId) ?? firstService;
  const selectedSlot =
    timeSlotGroups.find((slot) => slot.id === selectedSlotId) ?? timeSlotGroups[0];

  const displayDate = useMemo(() => {
    const match = upcomingDays.find((d) => d.iso === preferredDate);
    if (match) return `${match.label} (${match.sublabel})`;
    return preferredDate || 'Tomorrow';
  }, [preferredDate, upcomingDays]);

  const previewMessage = useMemo(
    () =>
      buildAppointmentMessage({
        name: patientName,
        treatment: `${selectedService.en} (${selectedService.fee})`,
        doctor,
        date: displayDate,
        slot: selectedSlot.value,
      }),
    [displayDate, doctor, patientName, selectedService, selectedSlot]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setNameError('Please enter patient name before sending.');
      return;
    }
    setNameError('');
    const url = buildWhatsAppUrl(previewMessage);
    setShowStatus(true);
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => setShowStatus(false), 4500);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="book-whatsapp"
      className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-br from-[#071930] via-[#0E2A4F] to-[#133B6E] text-white"
    >
      {/* Glowing Sky-Blue Radial Ambient Blobs */}
      <div
        className="pointer-events-none absolute -top-24 -left-20 w-[28rem] h-[28rem] rounded-full bg-sky-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-0 w-[30rem] h-[30rem] rounded-full bg-blue-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[24rem] rounded-full bg-sky-300/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300 mb-3">
                {booking.eyebrow}
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {booking.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-sky-100/80 leading-relaxed">
                {booking.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center self-start md:self-auto text-xs font-semibold text-sky-100 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-1.5 rounded-full whitespace-nowrap">
              Step {step} of 3
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* Left Dark Frosted Glass 3-Step Card */}
            <div className="lg:col-span-7 bg-white/10 backdrop-blur-2xl border border-white/20 text-white rounded-3xl p-5 sm:p-8 shadow-[0_24px_60px_-20px_rgba(4,12,28,0.55)] min-w-0">
              {/* Progress Stepper */}
              <div className="mb-7">
                <div className="grid grid-cols-3 gap-2">
                  {STEPS.map((item) => {
                    const isActive = step === item.id;
                    const isDone = step > item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setStep(item.id)}
                        className={`min-h-[44px] flex items-center justify-center gap-1.5 sm:gap-2 px-2 rounded-full border text-xs sm:text-sm font-semibold transition-all duration-200 ${isActive
                          ? 'bg-sky-400 text-[#071930] border-sky-300 shadow-lg shadow-sky-400/25'
                          : isDone
                            ? 'bg-white/20 text-white border-white/30 hover:bg-white/25'
                            : 'bg-white/10 text-sky-100/80 border-white/15 hover:bg-white/15'
                          }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${isActive
                            ? 'bg-[#071930] text-sky-300'
                            : isDone
                              ? 'bg-sky-400 text-[#071930]'
                              : 'bg-white/15 text-sky-100'
                            }`}
                        >
                          {isDone ? <Check className="w-3 h-3" /> : item.id}
                        </span>
                        <span className="truncate">{item.title}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3.5 h-1.5 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-blue-400 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* ---------- STEP 1: TREATMENT & OPTIONAL DOCTOR ---------- */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-heading font-semibold text-white mb-3">
                        1. Select Treatment
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {rateCard.services.map((service) => {
                          const isSelected = service.id === selectedServiceId;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => setSelectedServiceId(service.id)}
                              className={`min-h-[44px] px-4 py-2 rounded-2xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 max-w-full ${isSelected
                                ? 'bg-sky-400 text-[#071930] font-semibold border-sky-300 shadow-lg shadow-sky-400/25'
                                : 'bg-white/10 text-sky-100 font-medium border-white/20 hover:bg-white/20'
                                }`}
                            >
                              <span className="leading-tight">{service.en}</span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${isSelected
                                  ? 'bg-[#071930]/15 text-[#071930]'
                                  : 'bg-white/15 text-sky-100'
                                  }`}
                              >
                                {service.fee}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-heading font-semibold text-white mb-3 flex items-center gap-1.5">
                        <UserRound className="w-4 h-4 text-sky-300" />
                        <span>Preferred Doctor (Optional)</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setDoctor('Any Available Doctor')}
                          className={`min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${doctor === 'Any Available Doctor'
                            ? 'bg-sky-400 text-[#071930] border-sky-300 shadow-md shadow-sky-400/25'
                            : 'bg-white/10 text-sky-100 border-white/20 hover:bg-white/20'
                            }`}
                        >
                          Any Available Doctor
                        </button>
                        {doctors.map((doc) => {
                          const isSelected = doctor === doc.dropdownLabel;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => setDoctor(doc.dropdownLabel)}
                              className={`min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${isSelected
                                ? 'bg-sky-400 text-[#071930] border-sky-300 shadow-md shadow-sky-400/25'
                                : 'bg-white/10 text-sky-100 border-white/20 hover:bg-white/20'
                                }`}
                            >
                              {doc.shortName}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-8 bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-sky-400/25 transition-all whitespace-nowrap"
                      >
                        <span>Continue to Day &amp; Slot</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ---------- STEP 2: DAY & TIME SLOT ---------- */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-heading font-semibold text-white mb-3 flex items-center gap-1.5">
                        <CalendarDays className="w-4 h-4 text-sky-300" />
                        <span>2. Select Preferred Day</span>
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {upcomingDays.map((day) => {
                          const isSelected = preferredDate === day.iso;
                          return (
                            <button
                              key={day.iso}
                              type="button"
                              onClick={() => setPreferredDate(day.iso)}
                              className={`min-h-[60px] px-3 py-2.5 rounded-2xl border text-center transition-all duration-200 ${isSelected
                                ? 'bg-sky-400 text-[#071930] border-sky-300 shadow-lg shadow-sky-400/25'
                                : 'bg-white/10 text-sky-100 border-white/20 hover:bg-white/20'
                                }`}
                            >
                              <span className="block text-sm font-bold leading-tight">
                                {day.label}
                              </span>
                              <span
                                className={`block text-[11px] mt-0.5 ${isSelected ? 'text-[#071930]/80' : 'text-sky-200/80'
                                  }`}
                              >
                                {day.sublabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3.5">
                        <label
                          htmlFor="preferredDate"
                          className="block text-xs font-medium text-sky-200/90 mb-1.5"
                        >
                          Or pick another date:
                        </label>
                        <input
                          type="date"
                          id="preferredDate"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full border border-white/20 bg-white/10 text-white [color-scheme:dark] focus:outline-none focus:ring-2 focus:ring-sky-400/40 focus:border-sky-300 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-heading font-semibold text-white mb-3 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-sky-300" />
                        <span>Select Time Slot</span>
                      </p>
                      <div className="grid sm:grid-cols-3 gap-2.5">
                        {timeSlotGroups.map((slot) => {
                          const isSelected = selectedSlotId === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlotId(slot.id)}
                              className={`min-h-[64px] px-4 py-3 rounded-2xl border text-left transition-all duration-200 ${isSelected
                                ? 'bg-sky-400 text-[#071930] border-sky-300 shadow-lg shadow-sky-400/25'
                                : 'bg-white/10 text-sky-100 border-white/20 hover:bg-white/20'
                                }`}
                            >
                              <span className="block text-sm font-bold leading-tight">
                                {slot.label}
                              </span>
                              <span
                                className={`block text-[11px] mt-1 leading-snug ${isSelected ? 'text-[#071930]/80' : 'text-sky-200/80'
                                  }`}
                              >
                                {slot.sublabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center justify-center gap-2 min-h-[50px] px-8 bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-sky-400/25 transition-all whitespace-nowrap"
                      >
                        <span>Review &amp; Enter Name</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ---------- STEP 3: PATIENT NAME + LIVE PREVIEW + SEND ---------- */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="bg-white/10 rounded-2xl p-4 border border-white/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-white truncate">{selectedService.en}</p>
                        <p className="text-sky-100/85 mt-0.5">
                          {displayDate} • {selectedSlot.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-sky-300 hover:text-white font-bold underline underline-offset-2 min-h-[36px] px-2"
                      >
                        Change
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="patientName"
                        className="block text-sm font-heading font-semibold text-white mb-2"
                      >
                        3. Enter Patient Name
                      </label>
                      <input
                        type="text"
                        id="patientName"
                        value={patientName}
                        onChange={(e) => {
                          setPatientName(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        placeholder="e.g., Amit Joshi"
                        required
                        className="w-full min-h-[48px] px-5 py-3 rounded-full border border-white/25 bg-white/10 text-white placeholder:text-sky-200/70 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sky-400/40 focus:border-sky-300 text-base sm:text-sm"
                      />
                      {nameError && (
                        <p className="mt-1.5 text-xs font-semibold text-sky-200">{nameError}</p>
                      )}
                    </div>

                    <div className="lg:hidden">
                      <MessagePreviewCard
                        previewMessage={previewMessage}
                        previewTime={previewTime}
                      />
                    </div>

                    <div className="pt-1 flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] font-semibold px-6 rounded-full shadow-lg shadow-sky-400/25 transition-all text-base whitespace-nowrap"
                      >
                        <Send className="w-4 h-4 shrink-0" />
                        <span>Send on WhatsApp</span>
                      </button>
                    </div>

                    {showStatus && (
                      <p
                        role="status"
                        className="text-xs text-center font-semibold text-white bg-white/15 border border-white/25 py-2.5 px-4 rounded-full"
                      >
                        {booking.statusMessage}
                      </p>
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Right Crisp Light Preview Card (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 min-w-0">
              <MessagePreviewCard previewMessage={previewMessage} previewTime={previewTime} />
              <p className="mt-3 text-xs text-center text-sky-100/75">{booking.footerNote}</p>
            </div>
          </div>

          <p className="lg:hidden mt-5 text-xs text-center text-sky-100/75">
            {booking.footerNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
