import { useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import DoctorsSection from './components/DoctorsSection';
import RateCardDirectory from './components/RateCardDirectory';
import WhatsAppBooking from './components/WhatsAppBooking';
import PatientReviews from './components/PatientReviews';
import ClinicLocation from './components/ClinicLocation';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  const [bookingRequest, setBookingRequest] = useState(null);

  const scrollToBooking = useCallback(() => {
    const target = document.getElementById('book-whatsapp');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookDoctor = useCallback(
    (doctor) => {
      setBookingRequest({
        doctor: doctor.dropdownLabel,
        step: 1,
        requestId: Date.now(),
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectService = useCallback(
    (service) => {
      setBookingRequest({
        serviceId: service.id,
        step: 2,
        requestId: Date.now(),
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#EAF3FF] text-[#0B1F3A]">
      <Navbar />
      <main>
        <HeroCarousel />
        <DoctorsSection onBookDoctor={handleBookDoctor} />
        <RateCardDirectory onSelectService={handleSelectService} />
        <WhatsAppBooking bookingRequest={bookingRequest} />
        <PatientReviews />
        <ClinicLocation />
        <FaqSection />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
