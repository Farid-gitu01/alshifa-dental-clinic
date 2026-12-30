/**
 * Centralized Clinic & Localized Content Data for Al Shifa Dental Clinic.
 *
 * VERIFIED INFORMATION (integrated from official clinic details):
 * - Clinic Name, Address, Phone Numbers, WhatsApp Number, Google Maps Link
 * - Opening Days & Morning/Evening Timings (Sunday unconfirmed)
 * - Dentist Name, Qualification (B.D.S.), Experience (5 Years)
 * - 10 Official Dental Treatments (no prices invented)
 * - Official Clinic Introduction (grammar polished, meaning preserved)
 *
 * PENDING / TEMPORARY ASSETS (replace when provided by clinic):
 * - Actual clinic logo (currently geometric SVG mark)
 * - Clinic interior & exterior photographs
 * - Dentist photograph
 * - Treatment photographs
 * - Google Drive folder link
 * - Verified patient testimonials / Google reviews
 * - Official social media page links (none fabricated)
 */

import heroSmileImg from '../assets/images/hero-smile.jpg';
import heroCareImg from '../assets/images/hero-care.jpg';
import heroTechImg from '../assets/images/hero-tech.jpg';

import serviceWhiteningImg from '../assets/images/service-whitening.jpg';
import serviceImplantsImg from '../assets/images/service-implants.jpg';
import serviceRootCanalImg from '../assets/images/service-root-canal.jpg';
import serviceOrthodonticsImg from '../assets/images/service-orthodontics.jpg';
import serviceCleaningImg from '../assets/images/service-cleaning.jpg';
import serviceVeneersImg from '../assets/images/service-veneers.jpg';

import dentistPortraitImg from '../assets/images/dentist-portrait.jpg';

import galleryReceptionImg from '../assets/images/gallery-reception.jpg';
import galleryTreatmentRoomImg from '../assets/images/gallery-treatment-room.jpg';
import galleryEquipmentImg from '../assets/images/gallery-equipment.jpg';
import galleryLoungeImg from '../assets/images/gallery-lounge.jpg';
import galleryHallwayImg from '../assets/images/gallery-hallway.jpg';

/* Centralized asset references — all marked temporary until clinic provides real media */
export const CLINIC_ASSETS = {
  isTemporary: true,
  hero: {
    smile: heroSmileImg,
    care: heroCareImg,
    suite: heroTechImg,
  },
  dentist: {
    portrait: dentistPortraitImg,
  },
  treatments: {
    generalDentistry: heroCareImg,
    teethCleaning: serviceCleaningImg,
    rootCanal: serviceRootCanalImg,
    toothExtraction: galleryLoungeImg,
    dentalImplants: serviceImplantsImg,
    bracesAligners: serviceOrthodonticsImg,
    teethWhitening: serviceWhiteningImg,
    crownsBridges: serviceVeneersImg,
    dentures: galleryEquipmentImg,
    pediatricDentistry: heroSmileImg,
  },
  gallery: {
    suite: galleryEquipmentImg,
    treatmentRoom: galleryTreatmentRoomImg,
    consultation: galleryReceptionImg,
    equipment: galleryLoungeImg,
    environment: galleryHallwayImg,
  },
};

/* Single source of truth for verified clinic contact & location details */
export const CLINIC_INFO = {
  name: 'Al Shifa Dental Clinic',
  shortName: 'Al Shifa',
  subtitle: 'Dental Clinic',
  address: {
    full: 'Amir Khan Building, Shop No. 5, Opp. To Fatima Residency, Gaibi Nagar, Bhiwandi – 421302, District Thane, Maharashtra, India.',
    line1: 'Amir Khan Building, Shop No. 5',
    line2: 'Opp. To Fatima Residency, Gaibi Nagar',
    cityLine: 'Bhiwandi – 421302, District Thane, Maharashtra, India',
  },
  phones: {
    primary: '8080474225',
    secondary: '9766797820',
    primaryHref: 'tel:+918080474225',
    secondaryHref: 'tel:+919766797820',
  },
  whatsapp: {
    displayNumber: '8080474225',
    internationalNumber: '918080474225',
    isAvailable: true,
    defaultMessage: {
      en: 'Hello Al Shifa Dental Clinic, I would like to request an appointment.',
      hi: 'नमस्ते Al Shifa Dental Clinic, मैं अपॉइंटमेंट बुक करने का अनुरोध करना चाहता/चाहती हूँ।',
    },
  },
  maps: {
    profileUrl: 'https://maps.app.goo.gl/PbwrJ6iA2G4m4CY8A',
    directionsUrl: 'https://maps.app.goo.gl/PbwrJ6iA2G4m4CY8A',
    embedUrl:
      'https://maps.google.com/maps?q=Amir%20Khan%20Building%2C%20Shop%20No.%205%2C%20Opp.%20To%20Fatima%20Residency%2C%20Gaibi%20Nagar%2C%20Bhiwandi%20421302%2C%20Maharashtra%2C%20India&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  hours: {
    days: {
      en: 'Monday to Saturday',
      hi: 'सोमवार से शनिवार',
    },
    morning: '10:00 AM – 2:00 PM',
    evening: '5:00 PM – 10:30 PM',
    sunday: {
      en: 'Sunday timings not confirmed — please call to check availability.',
      hi: 'रविवार का समय अभी निश्चित नहीं है — कृपया कॉल करके पुष्टि करें।',
    },
  },
  dentist: {
    name: 'Dr. Mahammad Amir Aslam Patankar',
    qualification: 'B.D.S.',
    experience: {
      en: '5 Years',
      hi: '5 वर्ष',
    },
  },
  // No verified social links or Google Drive link provided yet
  socialLinks: [],
  pendingAssetsNote:
    'Actual clinic logo, interior/exterior photos, dentist photo, treatment photos, social links, and verified patient reviews are pending.',
};

/**
 * Builds a WhatsApp wa.me booking-request URL using the verified clinic number.
 */
export function buildWhatsAppUrl(message) {
  const digits = CLINIC_INFO.whatsapp.internationalNumber.replace(/\D/g, '');
  if (!CLINIC_INFO.whatsapp.isAvailable || !digits) return null;
  const text = message || CLINIC_INFO.whatsapp.defaultMessage.en;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

const CONTENT = {
  en: {
    languageToggleLabel: 'Switch language',
    nav: {
      links: [
        { label: 'Home', href: '#home' },
        { label: 'Services', href: '#services' },
        { label: 'About', href: '#about' },
        { label: 'Gallery', href: '#gallery' },
        { label: 'Contact', href: '#appointment' },
      ],
      bookCta: 'Book Appointment',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Gaibi Nagar, Bhiwandi • Dental Care',
      headlineStart: 'Every Smile Has a',
      headlineHighlight: 'Story to Tell',
      headlineEnd: '',
      description:
        'At Al Shifa Dental Clinic, we are committed to providing quality dental care with patient-focused treatment and affordable options. Explore our special introductory offers on dental treatments.',
      primaryCta: { label: 'Book Appointment', href: '#appointment' },
      secondaryCta: { label: 'Explore Services', href: '#services' },
      pillars: [
        'Patient-Focused Care',
        'Affordable Options',
        'Mon – Sat Timings',
      ],
      visualBadge: 'Illustrative Image',
      slides: [
        {
          id: 'hero-1',
          image: CLINIC_ASSETS.hero.smile,
          alt: 'Illustrative dental care image of a healthy natural smile',
          label: 'Quality Dental Care',
          caption: 'Patient-focused treatments with comfort in mind',
        },
        {
          id: 'hero-2',
          image: CLINIC_ASSETS.hero.care,
          alt: 'Illustrative image of a dentist reviewing diagnostic dental imaging with a patient',
          label: 'Clear Consultations',
          caption: 'Guidance tailored to your dental care needs',
        },
        {
          id: 'hero-3',
          image: CLINIC_ASSETS.hero.suite,
          alt: 'Illustrative image of a modern dental treatment suite',
          label: 'Affordable Options',
          caption: 'Ask about our special introductory offers',
        },
      ],
    },
    services: {
      eyebrow: 'Featured Services',
      heading: 'Dental Treatments We Provide',
      description:
        'Explore our dental treatment services at Al Shifa Dental Clinic. Contact us by phone or WhatsApp for consultation details and introductory offer information.',
      tempMediaNote: 'Illustrative visuals shown until actual clinic treatment photos are added.',
      inquiryAriaPrefix: 'Request appointment info for',
      items: [
        {
          id: 'general-dentistry',
          title: 'General Dentistry',
          description:
            'Routine dental check-ups, consultations, and essential oral care for maintaining healthy teeth and gums.',
          icon: 'Stethoscope',
          image: CLINIC_ASSETS.treatments.generalDentistry,
          alt: 'Illustrative image representing General Dentistry',
        },
        {
          id: 'teeth-cleaning',
          title: 'Teeth Cleaning',
          description:
            'Professional cleaning to remove plaque buildup, support gum health, and keep your smile fresh.',
          icon: 'Droplets',
          image: CLINIC_ASSETS.treatments.teethCleaning,
          alt: 'Illustrative image representing Teeth Cleaning',
        },
        {
          id: 'root-canal-treatment',
          title: 'Root Canal Treatment',
          description:
            'Restorative dental care aimed at treating infection inside a tooth and helping preserve your natural tooth.',
          icon: 'ShieldCheck',
          image: CLINIC_ASSETS.treatments.rootCanal,
          alt: 'Illustrative image representing Root Canal Treatment',
        },
        {
          id: 'tooth-extraction',
          title: 'Tooth Extraction',
          description:
            'Careful tooth removal performed when a damaged or problematic tooth cannot be restored.',
          icon: 'HeartPulse',
          image: CLINIC_ASSETS.treatments.toothExtraction,
          alt: 'Illustrative image representing Tooth Extraction',
        },
        {
          id: 'dental-implants',
          title: 'Dental Implants',
          description:
            'Long-term tooth replacement options designed to support natural function and balanced chewing.',
          icon: 'Layers',
          image: CLINIC_ASSETS.treatments.dentalImplants,
          alt: 'Illustrative image representing Dental Implants',
        },
        {
          id: 'braces-and-aligners',
          title: 'Braces and Aligners',
          description:
            'Orthodontic options including braces and aligners to gradually guide teeth into improved alignment.',
          icon: 'AlignCenter',
          image: CLINIC_ASSETS.treatments.bracesAligners,
          alt: 'Illustrative image representing Braces and Aligners',
        },
        {
          id: 'teeth-whitening',
          title: 'Teeth Whitening',
          description:
            'Cosmetic brightening treatments intended to reduce surface stains and enhance natural tooth shade.',
          icon: 'Sparkles',
          image: CLINIC_ASSETS.treatments.teethWhitening,
          alt: 'Illustrative image representing Teeth Whitening',
        },
        {
          id: 'crowns-and-bridges',
          title: 'Crowns and Bridges',
          description:
            'Custom restorations used to protect weakened teeth or bridge gaps left by missing teeth.',
          icon: 'Grid2x2',
          image: CLINIC_ASSETS.treatments.crownsBridges,
          alt: 'Illustrative image representing Crowns and Bridges',
        },
        {
          id: 'dentures',
          title: 'Dentures',
          description:
            'Removable tooth replacement solutions crafted to help restore comfortable eating and speaking.',
          icon: 'Smile',
          image: CLINIC_ASSETS.treatments.dentures,
          alt: 'Illustrative image representing Dentures',
        },
        {
          id: 'pediatric-dentistry',
          title: 'Pediatric Dentistry',
          description:
            'Gentle dental care focused on supporting healthy teeth, gums, and oral habits for children.',
          icon: 'Baby',
          image: CLINIC_ASSETS.treatments.pediatricDentistry,
          alt: 'Illustrative image representing Pediatric Dentistry',
        },
      ],
    },
    whyChoose: {
      eyebrow: 'Why Choose Us',
      heading: 'Patient-Focused Dental Care',
      description:
        'At Al Shifa Dental Clinic, every visit is centered around quality treatment, clear guidance, and affordable options.',
      items: [
        {
          id: 'patient-focused-care',
          title: 'Patient-Focused Care',
          description:
            'Clear explanations and attentive care focused on understanding your comfort and dental needs.',
          icon: 'HeartHandshake',
        },
        {
          id: 'affordable-options',
          title: 'Affordable Options & Offers',
          description:
            'Explore special introductory offers and affordable rates available for treatments at our new location.',
          icon: 'Tag',
        },
        {
          id: 'comfortable-experience',
          title: 'Comfortable Experience',
          description:
            'Calm, reassuring care designed to help you feel at ease throughout your dental visit.',
          icon: 'Armchair',
        },
        {
          id: 'hygiene-and-safety',
          title: 'Hygiene and Safety',
          description:
            'Commitment to cleanliness and careful clinical hygiene during every treatment session.',
          icon: 'Shield',
        },
        {
          id: 'convenient-timings',
          title: 'Morning & Evening Timings',
          description:
            'Open Monday to Saturday with both morning (10:00 AM – 2:00 PM) and evening (5:00 PM – 10:30 PM) hours.',
          icon: 'Clock',
        },
      ],
    },
    dentist: {
      eyebrow: 'Meet the Dentist',
      name: CLINIC_INFO.dentist.name,
      role: `${CLINIC_INFO.dentist.qualification} • ${CLINIC_INFO.name}`,
      image: CLINIC_ASSETS.dentist.portrait,
      alt: `Illustrative portrait placeholder for ${CLINIC_INFO.dentist.name}`,
      imageCaption: 'Temporary placeholder photo — actual dentist photo pending',
      highlights: [
        { label: 'Qualification', value: CLINIC_INFO.dentist.qualification },
        { label: 'Experience', value: CLINIC_INFO.dentist.experience.en },
      ],
      bio: [
        'Every Smile Has a Story to Tell. At Al Shifa Dental Clinic, we are committed to providing quality dental care with patient-focused treatment and affordable options.',
        'Consult with Dr. Mahammad Amir Aslam Patankar (B.D.S.), bringing 5 Years of experience, for routine dental care, restorative treatments, and guidance on suitable options for your smile.',
      ],
      ctaLabel: 'Request Appointment',
      note: 'Call or WhatsApp to confirm availability',
    },
    testimonials: {
      eyebrow: 'Patient Testimonials',
      heading: 'Patient Reviews & Google Profile',
      description:
        'We do not display fictional reviews. Genuine patient feedback will be added here as verified reviews are shared on our Google Business Profile.',
      cardTitle: 'Verified Reviews Coming Soon',
      cardDescription:
        'Visit Al Shifa Dental Clinic on Google Maps to view our official Google Business Profile, clinic location, and share or read authentic patient reviews.',
      badgeLabel: 'No Fake Reviews',
      ctaLabel: 'View Google Business Profile',
      highlights: [
        {
          id: 'verified-only',
          title: 'Authentic Feedback Only',
          text: 'Only verified patient reviews will be published in this section.',
        },
        {
          id: 'google-profile',
          title: 'Google Business Profile',
          text: 'Find location details and clinic updates directly on Google Maps.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Clinic Gallery Preview',
      heading: 'Clinic Visuals Preview',
      description:
        'Illustrative dental imagery is shown temporarily while actual interior and exterior photographs of Al Shifa Dental Clinic are pending.',
      demoTag: 'Temporary Illustrative Image',
      closeLabel: 'Close gallery preview',
      items: [
        {
          id: 'gallery-suite',
          title: 'Operatory Suite (Preview)',
          category: 'Treatment Space',
          caption: 'Illustrative preview image — actual clinic interior photo pending.',
          image: CLINIC_ASSETS.gallery.suite,
          alt: 'Temporary illustrative image of a dental operatory suite',
          featured: true,
        },
        {
          id: 'gallery-treatment-room',
          title: 'Treatment Room (Preview)',
          category: 'Clinical Suite',
          caption: 'Illustrative preview image — actual clinic photo pending.',
          image: CLINIC_ASSETS.gallery.treatmentRoom,
          alt: 'Temporary illustrative image of a dental treatment room',
          featured: false,
        },
        {
          id: 'gallery-consultation',
          title: 'Consultation Preview',
          category: 'Patient Care',
          caption: 'Illustrative preview image — actual clinic photo pending.',
          image: CLINIC_ASSETS.gallery.consultation,
          alt: 'Temporary illustrative image of a dental consultation',
          featured: false,
        },
        {
          id: 'gallery-equipment',
          title: 'Dental Chair & Equipment (Preview)',
          category: 'Equipment',
          caption: 'Illustrative preview image — actual clinic photo pending.',
          image: CLINIC_ASSETS.gallery.equipment,
          alt: 'Temporary illustrative image of a dental chair and overhead light',
          featured: false,
        },
        {
          id: 'gallery-environment',
          title: 'Clinic Environment (Preview)',
          category: 'Interior Preview',
          caption: 'Illustrative preview image — actual clinic photo pending.',
          image: CLINIC_ASSETS.gallery.environment,
          alt: 'Temporary illustrative image of a clean clinic corridor',
          featured: false,
        },
      ],
    },
    appointment: {
      eyebrow: 'Appointment Request',
      heading: 'Request Your Appointment',
      description:
        'Send an appointment request via WhatsApp or call us directly. Your appointment is confirmed only after our clinic responds to your request.',
      notice:
        'Submitting this form prepares a pre-filled WhatsApp message to start a booking conversation — it does not automatically confirm an appointment.',
      hoursHeading: 'Opening Hours',
      morningLabel: 'Morning',
      eveningLabel: 'Evening',
      callHeading: 'Call Us',
      whatsappButton: 'Request via WhatsApp',
      whatsappHelper: `WhatsApp: ${CLINIC_INFO.whatsapp.displayNumber}`,
      formHeading: 'Appointment Request Form',
      formBadge: 'WhatsApp Request',
      fields: {
        name: { label: 'Patient Name', placeholder: 'Enter full name' },
        phone: { label: 'Phone Number', placeholder: 'Enter mobile number' },
        date: { label: 'Preferred Date' },
        service: { label: 'Preferred Treatment', placeholder: 'Select a treatment' },
      },
      validation: {
        name: 'Please enter a valid patient name.',
        phone: 'Please enter a valid phone number (at least 7 digits).',
        date: 'Please select a preferred date.',
        service: 'Please select a treatment.',
      },
      submitLabel: 'Continue on WhatsApp',
      formFootNote:
        'Opens WhatsApp with your details pre-filled to request an appointment.',
      successTitle: 'Ready to Send on WhatsApp',
      successMessage:
        'Your appointment request details are ready. Click below to open WhatsApp and send the message — appointments are confirmed once the clinic replies.',
      sendAgainLabel: 'Open WhatsApp Again',
      resetLabel: 'Edit Request Details',
      summaryLabels: {
        name: 'Patient Name',
        phone: 'Phone Number',
        date: 'Preferred Date',
        service: 'Treatment',
      },
      map: {
        heading: 'Visit Al Shifa Dental Clinic',
        directionsLabel: 'Get Directions',
        iframeTitle: 'Google Maps location for Al Shifa Dental Clinic, Gaibi Nagar, Bhiwandi',
      },
    },
    footer: {
      description:
        'Every Smile Has a Story to Tell. Quality dental care with patient-focused treatment and affordable options in Gaibi Nagar, Bhiwandi.',
      sectionLinksHeading: 'Explore Sections',
      sectionLinks: [
        { label: '01 · Home', href: '#home' },
        { label: '02 · Featured Services', href: '#services' },
        { label: '03 · Why Choose Us', href: '#why-choose-us' },
        { label: '04 · Dentist Profile', href: '#about' },
        { label: '05 · Patient Reviews', href: '#testimonials' },
        { label: '06 · Clinic Gallery', href: '#gallery' },
        { label: '07 · Book Appointment', href: '#appointment' },
        { label: '08 · Contact Footer', href: '#footer' },
      ],
      contactHeading: 'Contact & Hours',
      whatsappLabel: `WhatsApp: ${CLINIC_INFO.whatsapp.displayNumber}`,
      directionsLabel: 'Get Directions on Google Maps',
      morningLabel: 'Morning',
      eveningLabel: 'Evening',
      copyright: '© 2026 Al Shifa Dental Clinic, Bhiwandi. All rights reserved.',
      mediaNote: 'Illustrative stock photos temporarily used pending actual clinic photography.',
    },
    floatingWhatsapp: {
      tooltipText: 'Chat with us',
      ariaLabel: 'Request an appointment with Al Shifa Dental Clinic on WhatsApp',
    },
  },
  hi: {
    languageToggleLabel: 'भाषा बदलें',
    nav: {
      links: [
        { label: 'होम', href: '#home' },
        { label: 'सेवाएँ', href: '#services' },
        { label: 'हमारे बारे में', href: '#about' },
        { label: 'गैलरी', href: '#gallery' },
        { label: 'संपर्क', href: '#appointment' },
      ],
      bookCta: 'अपॉइंटमेंट बुक करें',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
    },
    hero: {
      eyebrow: 'गैबी नगर, भिवंडी • डेंटल केयर',
      headlineStart: 'हर मुस्कान की',
      headlineHighlight: 'एक कहानी होती है',
      headlineEnd: '',
      description:
        'Al Shifa Dental Clinic में हम रोगी-केंद्रित उपचार और किफायती विकल्पों के साथ गुणवत्तापूर्ण डेंटल केयर देने के लिए प्रतिबद्ध हैं। हमारे विशेष शुरुआती ऑफर्स के बारे में जानें।',
      primaryCta: { label: 'अपॉइंटमेंट बुक करें', href: '#appointment' },
      secondaryCta: { label: 'सेवाएँ देखें', href: '#services' },
      pillars: [
        'रोगी-केंद्रित देखभाल',
        'किफायती विकल्प',
        'सोम – शनि समय',
      ],
      visualBadge: 'प्रतीकात्मक चित्र',
      slides: [
        {
          id: 'hero-1',
          image: CLINIC_ASSETS.hero.smile,
          alt: 'स्वस्थ प्राकृतिक मुस्कान का प्रतीकात्मक डेंटल केयर चित्र',
          label: 'गुणवत्तापूर्ण डेंटल केयर',
          caption: 'आराम को ध्यान में रखते हुए रोगी-केंद्रित उपचार',
        },
        {
          id: 'hero-2',
          image: CLINIC_ASSETS.hero.care,
          alt: 'रोगी के साथ डेंटल इमेजिंग की समीक्षा करते दंत चिकित्सक का प्रतीकात्मक चित्र',
          label: 'स्पष्ट परामर्श',
          caption: 'आपकी दंत आवश्यकताओं के अनुसार मार्गदर्शन',
        },
        {
          id: 'hero-3',
          image: CLINIC_ASSETS.hero.suite,
          alt: 'आधुनिक डेंटल ट्रीटमेंट रूम का प्रतीकात्मक चित्र',
          label: 'किफायती विकल्प',
          caption: 'हमारे विशेष शुरुआती ऑफर्स की जानकारी लें',
        },
      ],
    },
    services: {
      eyebrow: 'प्रमुख सेवाएँ',
      heading: 'हमारे द्वारा प्रदान किए जाने वाले डेंटल ट्रीटमेंट',
      description:
        'Al Shifa Dental Clinic में उपलब्ध दंत उपचार देखें। परामर्श और शुरुआती ऑफर्स की जानकारी के लिए कॉल या WhatsApp करें।',
      tempMediaNote: 'क्लिनिक की वास्तविक फ़ोटो आने तक प्रतीकात्मक चित्र दिखाए जा रहे हैं।',
      inquiryAriaPrefix: 'अपॉइंटमेंट जानकारी का अनुरोध करें:',
      items: [
        {
          id: 'general-dentistry',
          title: 'General Dentistry (सामान्य दंत चिकित्सा)',
          description:
            'स्वस्थ दाँतों और मसूड़ों के लिए नियमित जांच, परामर्श और आवश्यक दंत देखभाल।',
          icon: 'Stethoscope',
          image: CLINIC_ASSETS.treatments.generalDentistry,
          alt: 'General Dentistry का प्रतीकात्मक चित्र',
        },
        {
          id: 'teeth-cleaning',
          title: 'Teeth Cleaning (दाँतों की सफाई)',
          description:
            'प्लाक हटाने, मसूड़ों के स्वास्थ्य और ताज़ी मुस्कान के लिए प्रोफेशनल सफाई।',
          icon: 'Droplets',
          image: CLINIC_ASSETS.treatments.teethCleaning,
          alt: 'Teeth Cleaning का प्रतीकात्मक चित्र',
        },
        {
          id: 'root-canal-treatment',
          title: 'Root Canal Treatment (रूट कैनाल ट्रीटमेंट)',
          description:
            'दाँत के अंदर के संक्रमण के उपचार और प्राकृतिक दाँत को बचाने में सहायक देखभाल।',
          icon: 'ShieldCheck',
          image: CLINIC_ASSETS.treatments.rootCanal,
          alt: 'Root Canal Treatment का प्रतीकात्मक चित्र',
        },
        {
          id: 'tooth-extraction',
          title: 'Tooth Extraction (दाँत निकालना)',
          description:
            'जब किसी क्षतिग्रस्त या समस्याग्रस्त दाँत को बचाया नहीं जा सकता, तो सावधानीपूर्वक उपचार।',
          icon: 'HeartPulse',
          image: CLINIC_ASSETS.treatments.toothExtraction,
          alt: 'Tooth Extraction का प्रतीकात्मक चित्र',
        },
        {
          id: 'dental-implants',
          title: 'Dental Implants (डेंटल इम्प्लांट्स)',
          description:
            'प्राकृतिक कार्यक्षमता और संतुलित चबाने में सहायता के लिए दाँत प्रतिस्थापन विकल्प।',
          icon: 'Layers',
          image: CLINIC_ASSETS.treatments.dentalImplants,
          alt: 'Dental Implants का प्रतीकात्मक चित्र',
        },
        {
          id: 'braces-and-aligners',
          title: 'Braces and Aligners (ब्रेसेस और अलाइनर्स)',
          description:
            'दाँतों की बेहतर एलाइनमेंट के लिए Braces और Aligners जैसे ऑर्थोडॉन्टिक विकल्प।',
          icon: 'AlignCenter',
          image: CLINIC_ASSETS.treatments.bracesAligners,
          alt: 'Braces and Aligners का प्रतीकात्मक चित्र',
        },
        {
          id: 'teeth-whitening',
          title: 'Teeth Whitening (दाँत चमकाना)',
          description:
            'दाँतों के ऊपरी दाग कम करने और प्राकृतिक चमक बढ़ाने हेतु कॉस्मेटिक ट्रीटमेंट।',
          icon: 'Sparkles',
          image: CLINIC_ASSETS.treatments.teethWhitening,
          alt: 'Teeth Whitening का प्रतीकात्मक चित्र',
        },
        {
          id: 'crowns-and-bridges',
          title: 'Crowns and Bridges (क्राउन और ब्रिज)',
          description:
            'कमज़ोर दाँतों की सुरक्षा या गायब दाँतों की जगह भरने के लिए कस्टम रेस्टोरेशन।',
          icon: 'Grid2x2',
          image: CLINIC_ASSETS.treatments.crownsBridges,
          alt: 'Crowns and Bridges का प्रतीकात्मक चित्र',
        },
        {
          id: 'dentures',
          title: 'Dentures (नकली दाँत / डेंचर)',
          description:
            'आरामदायक खाने और बोलने में सहायता के लिए दाँत प्रतिस्थापन विकल्प।',
          icon: 'Smile',
          image: CLINIC_ASSETS.treatments.dentures,
          alt: 'Dentures का प्रतीकात्मक चित्र',
        },
        {
          id: 'pediatric-dentistry',
          title: 'Pediatric Dentistry (बच्चों की दंत चिकित्सा)',
          description:
            'बच्चों के स्वस्थ दाँतों, मसूड़ों और अच्छी मौखिक आदतों के लिए सौम्य देखभाल।',
          icon: 'Baby',
          image: CLINIC_ASSETS.treatments.pediatricDentistry,
          alt: 'Pediatric Dentistry का प्रतीकात्मक चित्र',
        },
      ],
    },
    whyChoose: {
      eyebrow: 'हमें क्यों चुनें',
      heading: 'रोगी-केंद्रित डेंटल केयर',
      description:
        'Al Shifa Dental Clinic में हर विज़िट गुणवत्तापूर्ण उपचार, स्पष्ट मार्गदर्शन और किफायती विकल्पों पर केंद्रित है।',
      items: [
        {
          id: 'patient-focused-care',
          title: 'रोगी-केंद्रित देखभाल',
          description:
            'आपके आराम और दंत आवश्यकताओं को समझते हुए स्पष्ट जानकारी और ध्यानपूर्ण देखभाल।',
          icon: 'HeartHandshake',
        },
        {
          id: 'affordable-options',
          title: 'किफायती विकल्प और ऑफर्स',
          description:
            'हमारे नए स्थान पर उपलब्ध विशेष शुरुआती ऑफर्स और किफायती दरों की जानकारी लें।',
          icon: 'Tag',
        },
        {
          id: 'comfortable-experience',
          title: 'आरामदायक अनुभव',
          description:
            'उपचार के दौरान आपको सहज और आश्वस्त महसूस कराने के लिए शांत व सहयोगी देखभाल।',
          icon: 'Armchair',
        },
        {
          id: 'hygiene-and-safety',
          title: 'स्वच्छता और सुरक्षा',
          description:
            'प्रत्येक उपचार के दौरान स्वच्छता और सावधानीपूर्वक क्लिनिकल हाइजीन पर विशेष ध्यान।',
          icon: 'Shield',
        },
        {
          id: 'convenient-timings',
          title: 'सुबह और शाम का समय',
          description:
            'सोमवार से शनिवार सुबह (10:00 AM – 2:00 PM) और शाम (5:00 PM – 10:30 PM) उपलब्ध।',
          icon: 'Clock',
        },
      ],
    },
    dentist: {
      eyebrow: 'चिकित्सक परिचय',
      name: CLINIC_INFO.dentist.name,
      role: `${CLINIC_INFO.dentist.qualification} • ${CLINIC_INFO.name}`,
      image: CLINIC_ASSETS.dentist.portrait,
      alt: `${CLINIC_INFO.dentist.name} का अस्थायी प्रतीकात्मक पोर्ट्रेट`,
      imageCaption: 'अस्थायी प्रतीकात्मक फ़ोटो — चिकित्सक की वास्तविक फ़ोटो लंबित है',
      highlights: [
        { label: 'योग्यता', value: CLINIC_INFO.dentist.qualification },
        { label: 'अनुभव', value: CLINIC_INFO.dentist.experience.hi },
      ],
      bio: [
        'हर मुस्कान की एक कहानी होती है। Al Shifa Dental Clinic में हम रोगी-केंद्रित उपचार और किफायती विकल्पों के साथ गुणवत्तापूर्ण डेंटल केयर देने के लिए प्रतिबद्ध हैं।',
        'नियमित दंत जांच, उपचार और उपयुक्त विकल्पों के मार्गदर्शन के लिए Dr. Mahammad Amir Aslam Patankar (B.D.S.), 5 वर्ष के अनुभव के साथ, से परामर्श लें।',
      ],
      ctaLabel: 'अपॉइंटमेंट का अनुरोध करें',
      note: 'उपलब्धता की पुष्टि के लिए कॉल या WhatsApp करें',
    },
    testimonials: {
      eyebrow: 'रोगियों के अनुभव',
      heading: 'रोगी समीक्षाएं और Google प्रोफ़ाइल',
      description:
        'हम काल्पनिक समीक्षाएं नहीं दिखाते। हमारे Google Business Profile पर साझा की गई वास्तविक समीक्षाएं यहाँ बाद में जोड़ी जाएंगी।',
      cardTitle: 'सत्यापित समीक्षाएं शीघ्र उपलब्ध होंगी',
      cardDescription:
        'हमारा आधिकारिक Google Business Profile देखने, लोकेशन जांचने और वास्तविक समीक्षाएं पढ़ने या साझा करने के लिए Google Maps पर Al Shifa Dental Clinic देखें।',
      badgeLabel: 'कोई नकली समीक्षा नहीं',
      ctaLabel: 'Google Business Profile देखें',
      highlights: [
        {
          id: 'verified-only',
          title: 'केवल वास्तविक समीक्षाएं',
          text: 'इस सेक्शन में केवल सत्यापित रोगी समीक्षाएं ही प्रकाशित की जाएंगी।',
        },
        {
          id: 'google-profile',
          title: 'Google Business Profile',
          text: 'Google Maps पर लोकेशन और क्लिनिक की जानकारी सीधे देखें।',
        },
      ],
    },
    gallery: {
      eyebrow: 'क्लिनिक गैलरी प्रीव्यू',
      heading: 'क्लिनिक चित्र प्रीव्यू',
      description:
        'Al Shifa Dental Clinic की वास्तविक अंदरूनी और बाहरी फ़ोटो आने तक अस्थायी प्रतीकात्मक चित्र दिखाए जा रहे हैं।',
      demoTag: 'अस्थायी प्रतीकात्मक चित्र',
      closeLabel: 'गैलरी प्रीव्यू बंद करें',
      items: [
        {
          id: 'gallery-suite',
          title: 'ऑपरेटरी रूम (प्रीव्यू)',
          category: 'ट्रीटमेंट स्पेस',
          caption: 'प्रतीकात्मक प्रीव्यू — वास्तविक क्लिनिक फ़ोटो लंबित है।',
          image: CLINIC_ASSETS.gallery.suite,
          alt: 'डेंटल ऑपरेटरी रूम का अस्थायी प्रतीकात्मक चित्र',
          featured: true,
        },
        {
          id: 'gallery-treatment-room',
          title: 'ट्रीटमेंट रूम (प्रीव्यू)',
          category: 'क्लिनिकल सुइट',
          caption: 'प्रतीकात्मक प्रीव्यू — वास्तविक क्लिनिक फ़ोटो लंबित है।',
          image: CLINIC_ASSETS.gallery.treatmentRoom,
          alt: 'डेंटल ट्रीटमेंट रूम का अस्थायी प्रतीकात्मक चित्र',
          featured: false,
        },
        {
          id: 'gallery-consultation',
          title: 'परामर्श प्रीव्यू',
          category: 'रोगी देखभाल',
          caption: 'प्रतीकात्मक प्रीव्यू — वास्तविक क्लिनिक फ़ोटो लंबित है।',
          image: CLINIC_ASSETS.gallery.consultation,
          alt: 'डेंटल परामर्श का अस्थायी प्रतीकात्मक चित्र',
          featured: false,
        },
        {
          id: 'gallery-equipment',
          title: 'डेंटल चेयर और उपकरण (प्रीव्यू)',
          category: 'उपकरण',
          caption: 'प्रतीकात्मक प्रीव्यू — वास्तविक क्लिनिक फ़ोटो लंबित है।',
          image: CLINIC_ASSETS.gallery.equipment,
          alt: 'डेंटल चेयर और उपकरण का अस्थायी प्रतीकात्मक चित्र',
          featured: false,
        },
        {
          id: 'gallery-environment',
          title: 'क्लिनिक वातावरण (प्रीव्यू)',
          category: 'इंटीरियर प्रीव्यू',
          caption: 'प्रतीकात्मक प्रीव्यू — वास्तविक क्लिनिक फ़ोटो लंबित है।',
          image: CLINIC_ASSETS.gallery.environment,
          alt: 'स्वच्छ क्लिनिक कॉरिडोर का अस्थायी प्रतीकात्मक चित्र',
          featured: false,
        },
      ],
    },
    appointment: {
      eyebrow: 'अपॉइंटमेंट अनुरोध',
      heading: 'अपॉइंटमेंट का अनुरोध करें',
      description:
        'WhatsApp पर अपॉइंटमेंट अनुरोध भेजें या हमें सीधे कॉल करें। क्लिनिक के उत्तर के बाद ही अपॉइंटमेंट की पुष्टि मानी जाएगी।',
      notice:
        'यह फ़ॉर्म आपकी जानकारी के साथ WhatsApp संदेश तैयार करता है — यह अपने आप अपॉइंटमेंट की पुष्टि नहीं करता।',
      hoursHeading: 'क्लिनिक का समय',
      morningLabel: 'सुबह',
      eveningLabel: 'शाम',
      callHeading: 'कॉल करें',
      whatsappButton: 'WhatsApp पर अनुरोध करें',
      whatsappHelper: `WhatsApp: ${CLINIC_INFO.whatsapp.displayNumber}`,
      formHeading: 'अपॉइंटमेंट अनुरोध फ़ॉर्म',
      formBadge: 'WhatsApp अनुरोध',
      fields: {
        name: { label: 'रोगी का नाम', placeholder: 'पूरा नाम लिखें' },
        phone: { label: 'फ़ोन नंबर', placeholder: 'मोबाइल नंबर लिखें' },
        date: { label: 'पसंदीदा तारीख' },
        service: { label: 'उपचार चुनें', placeholder: 'ट्रीटमेंट चुनें' },
      },
      validation: {
        name: 'कृपया सही नाम लिखें।',
        phone: 'कृपया सही फ़ोन नंबर लिखें (कम से कम 7 अंक)।',
        date: 'कृपया पसंदीदा तारीख चुनें।',
        service: 'कृपया कोई ट्रीटमेंट चुनें।',
      },
      submitLabel: 'WhatsApp पर आगे बढ़ें',
      formFootNote:
        'अपॉइंटमेंट अनुरोध के लिए आपकी जानकारी के साथ WhatsApp खुलेगा।',
      successTitle: 'WhatsApp पर भेजने के लिए तैयार',
      successMessage:
        'आपका अपॉइंटमेंट अनुरोध तैयार है। WhatsApp खोलने और संदेश भेजने के लिए नीचे क्लिक करें — क्लिनिक के जवाब के बाद अपॉइंटमेंट पक्का होगा।',
      sendAgainLabel: 'फिर से WhatsApp खोलें',
      resetLabel: 'जानकारी बदलें',
      summaryLabels: {
        name: 'रोगी का नाम',
        phone: 'फ़ोन नंबर',
        date: 'पसंदीदा तारीख',
        service: 'ट्रीटमेंट',
      },
      map: {
        heading: 'Al Shifa Dental Clinic का पता',
        directionsLabel: 'दिशा-निर्देश देखें',
        iframeTitle: 'Al Shifa Dental Clinic, गैबी नगर, भिवंडी का Google Maps लोकेशन',
      },
    },
    footer: {
      description:
        'हर मुस्कान की एक कहानी होती है। गैबी नगर, भिवंडी में रोगी-केंद्रित उपचार और किफायती विकल्पों के साथ गुणवत्तापूर्ण डेंटल केयर।',
      sectionLinksHeading: 'सभी सेक्शन',
      sectionLinks: [
        { label: '01 · होम', href: '#home' },
        { label: '02 · प्रमुख सेवाएँ', href: '#services' },
        { label: '03 · हमें क्यों चुनें', href: '#why-choose-us' },
        { label: '04 · चिकित्सक परिचय', href: '#about' },
        { label: '05 · रोगी समीक्षाएं', href: '#testimonials' },
        { label: '06 · क्लिनिक गैलरी', href: '#gallery' },
        { label: '07 · अपॉइंटमेंट', href: '#appointment' },
        { label: '08 · संपर्क फ़ुटर', href: '#footer' },
      ],
      contactHeading: 'संपर्क और समय',
      whatsappLabel: `WhatsApp: ${CLINIC_INFO.whatsapp.displayNumber}`,
      directionsLabel: 'Google Maps पर दिशा-निर्देश',
      morningLabel: 'सुबह',
      eveningLabel: 'शाम',
      copyright: '© 2026 Al Shifa Dental Clinic, भिवंडी। सर्वाधिकार सुरक्षित।',
      mediaNote: 'वास्तविक फ़ोटो मिलने तक अस्थायी प्रतीकात्मक चित्र उपयोग किए गए हैं।',
    },
    floatingWhatsapp: {
      tooltipText: 'चैट करें',
      ariaLabel: 'WhatsApp पर Al Shifa Dental Clinic से अपॉइंटमेंट का अनुरोध करें',
    },
  },
};

export function getLocalizedContent(language = 'en') {
  return CONTENT[language] || CONTENT.en;
}
