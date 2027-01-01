/**
 * Single source of truth for ALL clinic-specific data.
 * Edit this file to adapt the website for another clinic.
 */
export const clinicConfig = {
  // ---------- Brand ----------
  name: 'Dental Avenue',
  shortCode: 'DA',
  regNo: 'DEN/2026/XXXX',
  copyrightYear: 2026,
  tagline: 'Thoughtful, modern dentistry for your entire family.',
  footerNote: 'Appointments by request via WhatsApp or phone.',

  // ---------- Contact & Location ----------
  whatsappNumber: '919876543210',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  address: {
    lines: [
      'Suite 12 & 14, Ground Floor, Harmony Arcade,',
      'Opposite Central Park,',
      'Main Avenue',
    ],
    landmark: 'Opposite Central Park Gate 2',
    parkingNote: 'Two-wheeler and car parking available outside',
  },
  googleMapsEmbedUrl: 'https://www.google.com/maps?q=Central+Park&output=embed',
  googleMapsDirectionsUrl: 'https://maps.google.com/?q=Central+Park',

  // ---------- Clinic Timings & Booking Slots ----------
  schedule: {
    weekdaysLabel: 'Monday – Saturday',
    weekdaysHours: ['10:00 AM – 1:00 PM', '4:00 PM – 8:30 PM'],
    sundayLabel: 'Sunday',
    sundayNote: 'By Prior Appointment Only',
    // Structured 24h windows (Mon–Sat) used for the live clinic status badge
    openDays: [1, 2, 3, 4, 5, 6],
    windows: [
      { open: '10:00', close: '13:00', openLabel: '10:00 AM', closeLabel: '1:00 PM' },
      { open: '16:00', close: '20:30', openLabel: '4:00 PM', closeLabel: '8:30 PM' },
    ],
  },
  timeSlotGroups: [
    {
      id: 'morning',
      label: 'Morning',
      sublabel: '10:00 AM – 12:30 PM',
      value: 'Morning (10:00 AM – 12:30 PM)',
    },
    {
      id: 'afternoon',
      label: 'Afternoon',
      sublabel: '12:30 PM – 4:00 PM · Confirm slot',
      value: 'Afternoon (12:30 PM – 4:00 PM, subject to confirmation)',
    },
    {
      id: 'evening',
      label: 'Evening',
      sublabel: '4:00 PM – 8:30 PM',
      value: 'Evening (4:00 PM – 8:30 PM)',
    },
  ],

  // ---------- Full-Width Editorial Hero Carousel ----------
  hero: {
    title: 'Dental Avenue',
    subtitle: 'Thoughtful, modern dentistry for your entire family.',
    primaryCta: 'Book on WhatsApp',
    secondaryCta: 'View Treatments & Charges',
    autoPlayIntervalMs: 5500,
    slides: [
      {
        id: 'operatory',
        image:
          'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=85',
        fallback: 'https://placehold.co/1600x900/0F3D3E/FAF9F5?text=Dental+Avenue',
        alt: 'Calm, sunlit dental treatment room at Dental Avenue',
      },
      {
        id: 'chair',
        image:
          'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1800&q=85',
        fallback: 'https://placehold.co/1600x900/0F3D3E/FAF9F5?text=Modern+Operatory',
        alt: 'Modern dental operatory and ergonomic chair',
      },
      {
        id: 'diagnostics',
        image:
          'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1800&q=85',
        fallback: 'https://placehold.co/1600x900/0F3D3E/FAF9F5?text=Digital+Diagnostics',
        alt: 'Digital dental consultation and diagnostic equipment',
      },
      {
        id: 'reception',
        image:
          'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85',
        fallback: 'https://placehold.co/1600x900/0F3D3E/FAF9F5?text=Waiting+Lounge',
        alt: 'Minimal, calm patient reception lounge',
      },
      {
        id: 'family-care',
        image:
          'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1800&q=85',
        fallback: 'https://placehold.co/1600x900/0F3D3E/FAF9F5?text=Consultation+Room',
        alt: 'Patient consultation space at Dental Avenue',
      },
    ],
  },

  // ---------- Doctors Section ----------
  doctorsSection: {
    eyebrow: 'Our Clinicians',
    title: 'Meet the Doctors',
    subtitle:
      'Experienced specialists dedicated to calm, conservative, and unhurried dental care for adults and children.',
  },
  doctors: [
    {
      id: 'dr-deshmukh',
      name: 'Dr. Priya Deshmukh',
      shortName: 'Dr. Deshmukh',
      qualification: 'BDS, MDS — Endodontics & Conservative Dentistry',
      dropdownLabel: 'Dr. Priya Deshmukh (Endodontics)',
      specialty: 'Root canals, tooth-colored restorations, and cosmetic repairs',
      experience: '11 years experience',
      bio: 'Focuses on gentle single-sitting root canal therapy and conservative restorations designed to preserve natural teeth.',
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://placehold.co/800x1000/E6F1EF/0F3D3E?text=Dr.+Priya+Deshmukh',
      alt: 'Dr. Priya Deshmukh, Endodontist at Dental Avenue',
    },
    {
      id: 'dr-kulkarni',
      name: 'Dr. Rohan Kulkarni',
      shortName: 'Dr. Kulkarni',
      qualification: 'BDS, MDS — Oral Surgery & Implantology',
      dropdownLabel: 'Dr. Rohan Kulkarni (Implants & Surgery)',
      specialty: 'Dental implants, wisdom tooth care, and oral surgery',
      experience: '9 years experience',
      bio: 'Brings a measured, patient-first approach to wisdom tooth removals, implant planning, and full-arch rehabilitation.',
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://placehold.co/800x1000/E6F1EF/0F3D3E?text=Dr.+Rohan+Kulkarni',
      alt: 'Dr. Rohan Kulkarni, Oral Surgeon at Dental Avenue',
    },
    {
      id: 'dr-patil',
      name: 'Dr. Snehal Patil',
      shortName: 'Dr. Patil',
      qualification: 'BDS, MDS — Orthodontics & Dentofacial Orthopedics',
      dropdownLabel: 'Dr. Snehal Patil (Braces & Children)',
      specialty: 'Braces, clear aligners, and pediatric dentistry',
      experience: '7 years experience',
      bio: 'Specializes in orthodontic alignment for teens and adults, along with calm, reassuring dental visits for young children.',
      image:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
      fallback: 'https://placehold.co/800x1000/E6F1EF/0F3D3E?text=Dr.+Snehal+Patil',
      alt: 'Dr. Snehal Patil, Orthodontist at Dental Avenue',
    },
  ],

  // ---------- 3-Language Rate Card Directory ----------
  rateCard: {
    eyebrow: 'Fees & Services',
    title: 'Treatments & Charges',
    subtitle: 'उपचार आणि दरपत्रक (मराठी) • उपचार और शुल्क सूची (हिंदी) • English',
    updatedLabel: 'Updated December 2026',
    complianceNote:
      'An itemized bill is provided for every visit, and a written estimate is shared prior to any procedure.',
    currencyNote: 'All fees in INR (₹)',
    categories: [
      'All',
      'Consultation & X-Ray',
      'General & Preventive',
      'Root Canal & Crowns',
      'Braces & Implants',
    ],
    services: [
      {
        id: 'consultation',
        en: 'First Consultation & Oral Checkup',
        mr: 'प्राथमिक तपासणी व सल्लामसलत',
        hi: 'प्रारंभिक जांच और परामर्श',
        category: 'Consultation & X-Ray',
        fee: '₹300',
      },
      {
        id: 'rvg-xray',
        en: 'Digital RVG X-Ray',
        mr: 'डिजिटल आरव्हीजी एक्स-रे (दातांचा एक्स-रे)',
        hi: 'डिजिटल आरवीजी एक्स-रे (दांत का एक्स-रे)',
        category: 'Consultation & X-Ray',
        fee: '₹250',
      },
      {
        id: 'scaling',
        en: 'Scaling & Polishing (Teeth Cleaning)',
        mr: 'दात स्वच्छ करणे व पॉलिशिंग (स्केलिंग)',
        hi: 'दांतों की सफाई और पॉलिशिंग (स्केलिंग)',
        category: 'General & Preventive',
        fee: '₹1,200',
      },
      {
        id: 'composite-filling',
        en: 'Tooth-Colored Composite Filling',
        mr: 'दातांच्या रंगाचे सिमेंट भरणे (फिलिंग)',
        hi: 'दांत के रंग की फिलिंग (कम्पोजिट फिलिंग)',
        category: 'General & Preventive',
        fee: '₹1,000',
      },
      {
        id: 'simple-extraction',
        en: 'Simple Tooth Extraction',
        mr: 'साधा दात काढणे',
        hi: 'सामान्य दांत निकालना',
        category: 'General & Preventive',
        fee: '₹800',
      },
      {
        id: 'wisdom-tooth',
        en: 'Wisdom Tooth Surgery',
        mr: 'अक्कलदाढ शस्त्रक्रिया (विझडम टूथ)',
        hi: 'अक्ल दाढ़ की सर्जरी (विजडम टूथ)',
        category: 'General & Preventive',
        fee: '₹3,500',
      },
      {
        id: 'whitening',
        en: 'Teeth Whitening (Bleaching)',
        mr: 'दात पांढरे करणे (टीथ व्हाइटनिंग)',
        hi: 'दांत चमकाना (टीथ व्हाइटनिंग)',
        category: 'General & Preventive',
        fee: '₹5,500',
      },
      {
        id: 'rct',
        en: 'Root Canal Treatment (RCT)',
        mr: 'रूट कॅनाल उपचार (आरसीटी)',
        hi: 'रूट कैनाल उपचार (आरसीटी)',
        category: 'Root Canal & Crowns',
        fee: '₹3,500',
      },
      {
        id: 'pfm-crown',
        en: 'Ceramic / PFM Dental Crown (Cap)',
        mr: 'सिरॅमिक / पीएफएम कॅप (दाताची टोपी)',
        hi: 'सिरेमिक / पीएफएम कैप (दांत की टोपी)',
        category: 'Root Canal & Crowns',
        fee: '₹3,500',
      },
      {
        id: 'zirconia-crown',
        en: 'Zirconia Crown (Metal-Free Cap)',
        mr: 'झिरकोनिया कॅप (मेटल-फ्री टोपी)',
        hi: 'जिरकोनिया कैप (मेटल-फ्री टोपी)',
        category: 'Root Canal & Crowns',
        fee: '₹7,500',
      },
      {
        id: 'metal-braces',
        en: 'Metal Braces (Orthodontic Treatment)',
        mr: 'दातांना तार बसवणे (मेटल ब्रेसेस)',
        hi: 'दांतों में तार लगवाना (मेटल ब्रेसेस)',
        category: 'Braces & Implants',
        fee: '₹25,000',
      },
      {
        id: 'dental-implant',
        en: 'Dental Implant (Single Tooth)',
        mr: 'डेंटल इम्प्लांट (कृत्रिम दात रोपण)',
        hi: 'डेंटल इम्प्लांट (नकली दांत प्रत्यारोपण)',
        category: 'Braces & Implants',
        fee: '₹22,000',
      },
    ],
  },

  // ---------- WhatsApp Booking Section ----------
  booking: {
    eyebrow: 'Appointments',
    title: 'Request an Appointment on WhatsApp',
    subtitle:
      'Select your treatment, preferred day, and time below. Your message is prepared for our reception team to confirm availability.',
    previewStatus: 'Reception Desk',
    previewLabel: 'Preview',
    previewChip: 'Message ready to send',
    footerNote: 'No advance payment required. Pay directly at the clinic after your visit.',
    statusMessage: 'Opening WhatsApp with your appointment request...',
  },

  // ---------- Patient Reviews ----------
  reviewsSection: {
    eyebrow: 'Patient Experiences',
    title: 'In Their Words',
    subtitle:
      'Feedback from families and patients who visit Dental Avenue for routine and restorative care.',
    summaryLabel: 'Rated 4.9 / 5 by 240+ patients',
    swipeHint: 'Swipe to read more →',
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Meera Kulkarni',
      initials: 'MK',
      treatment: 'Root Canal Treatment',
      date: '2 weeks ago',
      rating: 5,
      quote:
        'I was anxious about having a root canal, but Dr. Priya Deshmukh kept the entire visit calm and comfortable. Every step and fee was explained clearly beforehand.',
    },
    {
      id: 'rev-2',
      name: 'Rajesh Sharma',
      initials: 'RS',
      treatment: 'Scaling & Consultation',
      date: '1 month ago',
      rating: 5,
      quote:
        'A spotless, quiet clinic. Sterile pouches were opened in front of me, the digital X-ray was easy to follow on the screen, and the billing matched the written estimate.',
    },
    {
      id: 'rev-3',
      name: 'Neha & Aarav Joshi',
      initials: 'NJ',
      treatment: 'Pediatric Checkup & Filling',
      date: '1 month ago',
      rating: 5,
      quote:
        'Scheduling on WhatsApp was effortless and we were seen on time. Dr. Snehal was wonderfully patient with my seven-year-old son throughout the appointment.',
    },
  ],

  // ---------- FAQs ----------
  faqSection: {
    eyebrow: 'Common Questions',
    title: 'Frequently Asked Questions',
    subtitle: 'Helpful details about appointments, fees, hygiene, and clinic hours.',
  },
  faqs: [
    {
      id: 'advance-payment',
      question: 'Is any online payment required when requesting an appointment?',
      answer:
        'No. Send your preferred day and time on WhatsApp and our reception will confirm your slot. Payment is settled directly at the clinic after your consultation or procedure.',
    },
    {
      id: 'fee-estimates',
      question: 'Will I know the cost before treatment begins?',
      answer:
        'Yes. Standard charges are listed above in English, Marathi, and Hindi. Before starting any procedure, your clinician shares a written, itemized estimate for your review.',
    },
    {
      id: 'comfort',
      question: 'What if I feel anxious about dental procedures?',
      answer:
        'Please mention it when booking or at reception. We set aside unhurried appointment times and use gentle local anesthesia so treatments such as fillings, extractions, and root canals stay comfortable.',
    },
    {
      id: 'sterilization',
      question: 'How are dental instruments sterilized?',
      answer:
        'Instruments undergo ultrasonic cleaning followed by Class-B vacuum autoclave sterilization, and are stored in sealed pouches opened fresh for each patient.',
    },
    {
      id: 'urgent-visits',
      question: 'Can you accommodate sudden toothaches?',
      answer:
        'We reserve time during regular clinic hours for urgent pain or broken teeth. Call or message us on WhatsApp so we can advise you on the earliest available slot.',
    },
    {
      id: 'sunday-hours',
      question: 'Are Sunday appointments available?',
      answer:
        'Standard hours run Monday through Saturday (10:00 AM – 1:00 PM and 4:00 PM – 8:30 PM). Sunday visits are scheduled by prior appointment only.',
    },
  ],
};
