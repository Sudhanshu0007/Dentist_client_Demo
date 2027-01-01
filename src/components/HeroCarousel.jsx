import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { clinicConfig } from '../data/clinicConfig';

export default function HeroCarousel() {
  const { hero } = clinicConfig;
  const { slides, autoPlayIntervalMs } = hero;
  const totalSlides = slides.length;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const goToSlide = useCallback(
    (index) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goPrev = useCallback(() => goToSlide(currentSlide - 1), [currentSlide, goToSlide]);
  const goNext = useCallback(() => goToSlide(currentSlide + 1), [currentSlide, goToSlide]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, autoPlayIntervalMs);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides, autoPlayIntervalMs, currentSlide]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setIsPaused(false);
  };

  const slideNum = String(currentSlide + 1).padStart(2, '0');
  const totalNum = String(totalSlides).padStart(2, '0');

  return (
    <section
      aria-label={`${clinicConfig.name} clinic showcase`}
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[64vh] min-h-[500px] md:h-[78vh] max-h-[700px] overflow-hidden bg-[#071930] focus:outline-none"
    >
      {/* Full-Width Cross-Fading Slides Behind Floating Dark Glass Navbar */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                isActive ? 'scale-100' : 'scale-105'
              }`}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = slide.fallback;
              }}
            />
          </div>
        );
      })}

      {/* Deep Ocean Navy Gradient Overlay (Sharp Text, No Box Clutter) */}
      <div
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#071930]/90 via-[#0E2A4F]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none md:hidden absolute inset-0 z-20 bg-gradient-to-t from-[#071930]/90 via-[#0E2A4F]/40 to-[#071930]/20"
        aria-hidden="true"
      />

      {/* Sharp White Editorial Copy */}
      <div className="relative z-30 h-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex items-end md:items-center pb-14 md:pb-0 md:pt-12">
        <div className="max-w-xl space-y-4 sm:space-y-5">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
            {hero.title}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-sky-100/90 font-normal leading-relaxed max-w-md">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#book-whatsapp"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-gradient-to-r from-sky-400 to-blue-500 hover:opacity-95 text-[#071930] font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-sky-400/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href="#rate-card"
              className="inline-flex items-center justify-center min-h-[48px] px-5 border border-sky-200/50 hover:border-white bg-white/5 hover:bg-white/15 backdrop-blur-sm text-white font-medium text-sm sm:text-base rounded-full transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Treatments &amp; Charges
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Glass Left / Right Carousel Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous clinic photo"
        className="hidden sm:inline-flex items-center justify-center absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#071930]/40 hover:bg-[#071930]/70 text-white border border-sky-200/25 backdrop-blur-md transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next clinic photo"
        className="hidden sm:inline-flex items-center justify-center absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#071930]/40 hover:bg-[#071930]/70 text-white border border-sky-200/25 backdrop-blur-md transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Indicator Track with Animated Progress Bar */}
      <div
        className="absolute bottom-2 sm:bottom-3 inset-x-0 z-30 flex items-center justify-center"
        role="tablist"
        aria-label="Clinic gallery slides"
      >
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1} of ${totalSlides}`}
              onClick={() => goToSlide(index)}
              className="inline-flex items-center justify-center min-w-[36px] min-h-[44px] focus:outline-none"
            >
              {isActive ? (
                <span className="relative block w-10 h-1.5 rounded-full bg-white/30 overflow-hidden">
                  <span
                    key={`${slide.id}-${currentSlide}`}
                    className="hero-progress-bar block h-full w-full bg-sky-400 rounded-full"
                    style={{
                      animationDuration: `${autoPlayIntervalMs}ms`,
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  />
                </span>
              ) : (
                <span className="block w-1.5 h-1.5 rounded-full bg-white/50 hover:bg-white/80 transition-colors" />
              )}
            </button>
          );
        })}
      </div>

      {/* Quiet Understated Slide Counter (Tablet & Desktop) */}
      <div
        className="hidden sm:flex items-center gap-1.5 absolute bottom-5 right-6 lg:right-8 z-30 text-xs font-medium tracking-[0.2em] text-sky-100/80 tabular-nums select-none"
        aria-hidden="true"
      >
        <span className="text-white font-semibold">{slideNum}</span>
        <span className="text-white/40">/</span>
        <span>{totalNum}</span>
      </div>
    </section>
  );
}
