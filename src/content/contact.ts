export const contactContent = {
  hero: {
    breadcrumb: 'Contact',
    eyebrow: 'BOOK A TRIAL CLASS & CONCIERGE',
    titlePrefix: 'Your first step onto',
    titleAccent: 'the studio floor.',
    description:
      'Reserve a $20 introductory trial class, inquire about Youth Conservatory placement, or request studio rental dates. Our concierge responds within one business day.',
    metrics: [
      { value: '< 24h', label: 'Concierge Reply', testId: 'contact-metric-reply' },
      { value: '$20', label: 'Intro Trial Class', testId: 'contact-metric-trial' },
      { value: '2', label: 'NYC Studio Lofts', testId: 'contact-metric-studios' },
    ],
    testId: 'contact-hero',
  },
  form: {
    eyebrow: 'TRIAL CLASS & INQUIRY FORM',
    title: 'Tell us how you',
    titleAccent: 'want to move.',
    description:
      'Select your preferred discipline and experience level below. If you arrived from a specific class or membership tier, we have pre-filled it for your convenience.',
    fields: {
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Clara Hendriks',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      styleLabel: 'Preferred Dance Style',
      levelLabel: 'Experience Level',
      studioLabel: 'Preferred Studio',
      messageLabel: 'Goals, Preferred Day, or Notes',
      messagePlaceholder: 'Share your goals, preferred class time, or Youth Conservatory age...',
    },
    styleOptions: [
      'Contemporary',
      'Classical Ballet',
      'Hip-Hop & Street',
      'Heels & Commercial',
      'Mobility & Conditioning',
      'Youth Conservatory (Ages 6–17)',
      'Studio Rental Inquiry',
    ],
    levelOptions: [
      'Complete Beginner',
      'Returning Dancer / Open Level',
      'Intermediate',
      'Advanced / Pre-Professional',
    ],
    studioOptions: [
      'SoHo Flagship (148 Mercer St)',
      'Williamsburg Loft (84 Wythe Ave)',
      'Either Location',
    ],
    submitLabel: 'Request Trial Reservation',
    resetLabel: 'Submit Another Request',
    validation: {
      nameRequired: 'Please enter your full name.',
      emailInvalid: 'Please enter a valid email address.',
      messageRequired: 'Please share a brief note or preferred day so our concierge can assist you.',
    },
    success: {
      eyebrow: 'RESERVATION REQUEST RECEIVED',
      title: 'We are holding space for you.',
      description:
        'Thank you for reaching out to Élan Movement Studio. Our concierge will email your trial pass confirmation and arrival guide shortly.',
      summaryLabels: {
        dancer: 'Dancer',
        style: 'Style',
        level: 'Level',
        studio: 'Studio',
      },
    },
    testId: 'contact-trial-form',
  },
  studioDetails: {
    eyebrow: 'DIRECT CONCIERGE',
    title: 'Visit or message',
    titleAccent: 'our studios.',
    cards: [
      {
        title: 'SoHo Flagship',
        detail: '148 Mercer Street, Loft 3B, New York, NY 10012',
        meta: 'Mon–Fri 8:00 AM–9:30 PM · Sat–Sun 9:00 AM–7:00 PM',
        phone: '+1 (212) 555-0194',
        testId: 'contact-card-soho',
      },
      {
        title: 'Williamsburg Loft',
        detail: '84 Wythe Avenue, Floor 2, Brooklyn, NY 11249',
        meta: 'Mon–Fri 8:30 AM–9:00 PM · Sat–Sun 9:00 AM–6:30 PM',
        phone: '+1 (718) 555-0148',
        testId: 'contact-card-williamsburg',
      },
    ],
    email: 'concierge@elanmovement.com',
    whatsappLabel: 'Message Studio Concierge on WhatsApp',
    whatsappHref: 'https://wa.me/12125550194?text=Hello%20Elan%20Movement%20Studio%2C%20I%20would%20like%20to%20book%20a%20trial%20class.',
  },
  quickFaq: {
    eyebrow: 'BEFORE YOUR FIRST VISIT',
    title: 'Arrival',
    titleAccent: 'essentials.',
    items: [
      {
        question: 'What should I wear to my first trial class?',
        answer:
          'Wear comfortable, breathable layers you can move freely in. Contemporary and Conditioning are barefoot or in grippy socks; Ballet recommends canvas slippers; Hip-Hop requires clean indoor sneakers.',
        testId: 'contact-faq-wear',
      },
      {
        question: 'How early should I arrive?',
        answer:
          'Plan to arrive 15 minutes before class so our desk concierge can check you in, show you the lockers and water refill station, and introduce you to your instructor.',
        testId: 'contact-faq-arrive',
      },
      {
        question: 'Are showers and changing rooms available?',
        answer:
          'Yes—both studios offer private changing suites, complimentary towels, and secure oak day-lockers.',
        testId: 'contact-faq-lockers',
      },
    ],
  },
} as const
