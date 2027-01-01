import { clinicConfig } from '../data/clinicConfig';

/**
 * Generates an encoded https://wa.me link for a given message and clinic number.
 */
export function buildWhatsAppUrl(message, phone = clinicConfig.whatsappNumber) {
  const digits = String(phone).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Pre-filled appointment booking message used by the WhatsAppBooking form and live preview.
 */
export function buildAppointmentMessage({
  clinicName = clinicConfig.name,
  name,
  treatment,
  doctor,
  date,
  slot,
}) {
  const patientName = (name || '').trim() || '[Your Name]';
  const preferredDate = date || 'Tomorrow';

  return (
    `Hello ${clinicName}, I would like to request an appointment.\n\n` +
    `• Patient Name: ${patientName}\n` +
    `• Treatment: ${treatment}\n` +
    `• Preferred Doctor: ${doctor}\n` +
    `• Preferred Date: ${preferredDate}\n` +
    `• Time Slot: ${slot}\n\n` +
    `Please confirm availability. Thank you.`
  );
}

/**
 * Pre-filled rate card inquiry message for a specific treatment row.
 */
export function buildServiceInquiryMessage(service, clinicName = clinicConfig.name) {
  return `Hello ${clinicName}, I would like to inquire about "${service.en}" (listed fee: ${service.fee}).`;
}

/**
 * Pre-filled message for booking directly with a specific doctor card.
 */
export function buildDoctorBookingMessage(doctor, clinicName = clinicConfig.name) {
  return `Hello ${clinicName}, I would like to request an appointment with ${doctor.name}.`;
}
