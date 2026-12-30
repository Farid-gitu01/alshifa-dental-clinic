/**
 * Centralized DEMO DATA for Alshifa Dental Clinic.
 *
 * IMPORTANT:
 * Every entry in this file is temporary placeholder content created for
 * demonstration purposes only. Replace all values, images, and contact details
 * with verified clinic information before launching to production.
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

export const SITE_META = {
  clinicName: 'Alshifa Dental Clinic',
  shortName: 'Alshifa',
  subtitle: 'Dental Clinic',
  demoBannerText: 'Demo Preview — Placeholder Content',
  temporaryDescription:
    'Thoughtful dental care designed around comfort, clarity, and healthy everyday smiles. This website currently displays temporary demo content pending verified clinic details.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#appointment' },
];

export const HERO_CONTENT = {
  eyebrow: 'Demo Preview • Modern Dental Care',
  headlineStart: 'Healthy,',
  headlineHighlight: 'Confident Smiles',
  headlineEnd: 'Start With Gentle Care',
  description:
    'Welcome to Alshifa Dental Clinic. Discover a calm, modern space built around patient comfort and thoughtful dental treatments. (Temporary demo copy.)',
  primaryCta: { label: 'Book Appointment', href: '#appointment' },
  secondaryCta: { label: 'Explore Services', href: '#services' },
  pillars: [
    'Modern Treatment Approach',
    'Calm Patient Environment',
    'Clear Care Guidance',
  ],
  slides: [
    {
      id: 'hero-1',
      image: heroSmileImg,
      alt: 'Illustrative demo image of a relaxed patient with a bright natural smile',
      label: 'Cosmetic & Smile Care',
      caption: 'Natural-looking aesthetics guided by comfort',
    },
    {
      id: 'hero-2',
      image: heroCareImg,
      alt: 'Illustrative demo image of a dentist reviewing a panoramic X-ray with a patient',
      label: 'Patient-Centered Consultations',
      caption: 'Clear diagnostic conversations tailored to your needs',
    },
    {
      id: 'hero-3',
      image: heroTechImg,
      alt: 'Illustrative demo image of a bright minimalist dental treatment suite',
      label: 'Calm Clinical Environment',
      caption: 'Bright, tranquil suites designed to ease visits',
    },
  ],
};

export const SERVICES_CONTENT = {
  eyebrow: 'Featured Services',
  heading: 'Comprehensive Dental Treatments',
  description:
    'Explore our core demonstration service categories below. Final treatment offerings and clinical descriptions will be updated with verified clinic details.',
  demoNote: 'Temporary demo descriptions & illustrative visuals',
  items: [
    {
      id: 'teeth-whitening',
      title: 'Teeth Whitening',
      description:
        'Gentle cosmetic brightening options designed to refresh natural tooth shade while keeping enamel comfort in mind.',
      icon: 'Sparkles',
      image: serviceWhiteningImg,
      alt: 'Illustrative demo photo representing teeth whitening care',
    },
    {
      id: 'dental-implants',
      title: 'Dental Implants',
      description:
        'Structured tooth-replacement solutions aimed at restoring natural function, bite balance, and everyday confidence.',
      icon: 'Layers',
      image: serviceImplantsImg,
      alt: 'Illustrative demo photo of a minimalist dental implant model',
    },
    {
      id: 'root-canal-treatment',
      title: 'Root Canal Treatment',
      description:
        'Careful restorative procedures focused on preserving natural teeth and relieving discomfort calmly and precisely.',
      icon: 'ShieldCheck',
      image: serviceRootCanalImg,
      alt: 'Illustrative demo photo of a dentist reviewing 3D dental root imaging',
    },
    {
      id: 'braces-orthodontics',
      title: 'Braces & Orthodontics',
      description:
        'Modern alignment pathways including braces and clear aligners to support healthier bite symmetry over time.',
      icon: 'AlignCenter',
      image: serviceOrthodonticsImg,
      alt: 'Illustrative demo photo of clear orthodontic aligners in a tray',
    },
    {
      id: 'dental-cleaning',
      title: 'Dental Cleaning',
      description:
        'Routine preventive hygiene visits to gently remove buildup, support gum health, and maintain fresh oral care habits.',
      icon: 'Droplets',
      image: serviceCleaningImg,
      alt: 'Illustrative demo photo of a routine dental cleaning and examination',
    },
    {
      id: 'dental-veneers',
      title: 'Dental Veneers',
      description:
        'Custom ceramic shells crafted to refine tooth shape, proportion, and shade for a balanced, natural-looking smile.',
      icon: 'Smile',
      image: serviceVeneersImg,
      alt: 'Illustrative demo photo of translucent porcelain dental shade tabs',
    },
  ],
};

export const WHY_CHOOSE_CONTENT = {
  eyebrow: 'Why Choose Us',
  heading: 'Thoughtful Care at Every Step',
  description:
    'Built around clarity, calm surroundings, and attentive dental guidance. Temporary placeholder highlights for demo preview.',
  items: [
    {
      id: 'modern-technology',
      title: 'Modern Dental Technology',
      description:
        'Up-to-date clinical tools and imaging concepts intended to make assessments clearer and visits more streamlined.',
      icon: 'Cpu',
    },
    {
      id: 'patient-focused-care',
      title: 'Patient-Focused Care',
      description:
        'Every appointment is structured around clear communication so you understand options comfortably before any decision.',
      icon: 'HeartHandshake',
    },
    {
      id: 'comfortable-experience',
      title: 'Comfortable Treatment Experience',
      description:
        'A calm, welcoming pace and serene environment designed to help visits feel relaxed and reassuring.',
      icon: 'Armchair',
    },
    {
      id: 'hygiene-and-safety',
      title: 'Hygiene and Safety',
      description:
        'Dedicated cleanliness practices and structured sterilization protocols to support a spotless treatment space.',
      icon: 'Shield',
    },
    {
      id: 'professional-dental-care',
      title: 'Professional Dental Care',
      description:
        'Attentive, methodical care planning tailored to individual oral health goals without unnecessary complexity.',
      icon: 'Stethoscope',
    },
  ],
};

export const DENTIST_CONTENT = {
  eyebrow: 'Meet the Dentist',
  heading: 'Placeholder Dentist Profile',
  name: 'Dr. [Dentist Name]',
  role: 'Lead Dentist — [Placeholder Title]',
  qualification: '[Dental Qualification]',
  experience: '[Years of Experience]',
  image: dentistPortraitImg,
  alt: 'Placeholder portrait photograph representing a dentist profile',
  imageCaption: 'Temporary placeholder portrait — demo preview only',
  bio: [
    'This section is reserved for the verified introduction of the clinic’s lead dentist. Replace this temporary text with an authentic summary of clinical focus, approach to patient comfort, and areas of practice.',
    'Final qualifications, registration details, professional memberships, and years of experience will be added once confirmed by Alshifa Dental Clinic.',
  ],
  highlights: [
    { label: 'Qualification', value: '[Dental Qualification]' },
    { label: 'Experience', value: '[Years of Experience]' },
    { label: 'Focus Area', value: '[Primary Practice Focus]' },
  ],
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: 'Patient Testimonials',
  heading: 'Fictional Demo Reflections',
  description:
    'The quotes below are strictly fictional placeholder testimonials illustrating the layout. They do not represent real patient feedback.',
  badgeLabel: 'Fictional Demo Testimonial',
  items: [
    {
      id: 'demo-t-1',
      name: '[Patient Name A]',
      service: 'Teeth Whitening — Demo',
      quote:
        'Placeholder testimonial illustrating how patient feedback will appear once genuine, verified clinic reviews are collected and approved.',
    },
    {
      id: 'demo-t-2',
      name: '[Patient Name B]',
      service: 'Dental Cleaning — Demo',
      quote:
        'Example review copy showing the tone and spacing of the testimonial slider. This entry is fictional and reserved for future real feedback.',
    },
    {
      id: 'demo-t-3',
      name: '[Patient Name C]',
      service: 'Braces & Orthodontics — Demo',
      quote:
        'Temporary demonstration quote highlighting how calm visit descriptions and treatment notes fit cleanly inside this layout.',
    },
    {
      id: 'demo-t-4',
      name: '[Patient Name D]',
      service: 'Dental Implants — Demo',
      quote:
        'Sample fictional entry to preview responsive sliding across desktop, tablet, and mobile viewports prior to launch.',
    },
  ],
};

export const GALLERY_CONTENT = {
  eyebrow: 'Clinic Gallery Preview',
  heading: 'Serene Spaces & Modern Interiors',
  description:
    'Illustrative architectural imagery previewing the intended visual atmosphere. These are temporary demo visuals, not actual photographs of Alshifa Dental Clinic.',
  demoTag: 'Illustrative Demo Visual',
  items: [
    {
      id: 'gallery-equipment',
      title: 'Modern Operatory Suite',
      category: 'Treatment Space',
      caption: 'Clean minimalist dental suite with soft daylight and ergonomic seating (demo visual).',
      image: galleryEquipmentImg,
      alt: 'Illustrative demo image of a minimalist white modern dental clinic suite',
      featured: true,
    },
    {
      id: 'gallery-treatment-room',
      title: 'Dental Treatment Room',
      category: 'Clinical Suite',
      caption: 'Bright sunlit treatment room with clean cabinetry and natural light (demo visual).',
      image: galleryTreatmentRoomImg,
      alt: 'Illustrative demo image of a sunlit dental treatment room',
      featured: false,
    },
    {
      id: 'gallery-care-detail',
      title: 'Cosmetic Consultation',
      category: 'Care Preview',
      caption: 'Attentive shade-matching and aesthetic planning preview (demo visual).',
      image: galleryReceptionImg,
      alt: 'Illustrative demo image of a cosmetic dental shade matching consultation',
      featured: false,
    },
    {
      id: 'gallery-equipment-chair',
      title: 'Dental Equipment',
      category: 'Technology',
      caption: 'Contemporary dental chair and precision overhead lighting (demo visual).',
      image: galleryLoungeImg,
      alt: 'Illustrative demo image of sleek modern dental chair and overhead light',
      featured: false,
    },
    {
      id: 'gallery-hallway',
      title: 'Clinic Environment',
      category: 'Architecture',
      caption: 'Serene minimalist white corridor with recessed lighting (demo visual).',
      image: galleryHallwayImg,
      alt: 'Illustrative demo image of a spotless white minimalist clinic corridor',
      featured: false,
    },
  ],
};

export const WHATSAPP_CONFIG = {
  // Replace with verified clinic WhatsApp number in international format (digits only, e.g. '919XXXXXXXXX')
  phoneNumber: '',
  isAvailable: false,
  placeholderLabel: '[WhatsApp Number Placeholder]',
  tooltipText: 'Chat with us',
  unavailableLabel: 'WhatsApp chat unavailable — placeholder number not configured',
  unavailableNotice:
    'WhatsApp chat is disabled in this demo. Add a verified clinic number in src/data/demoData.js to enable the wa.me link.',
};

export const getWhatsAppUrl = () => {
  const digits = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, '');
  if (!WHATSAPP_CONFIG.isAvailable || digits.length < 7) return null;
  return `https://wa.me/${digits}`;
};

export const LOCATION_CONFIG = {
  heading: 'Location Preview',
  name: 'Bhiwandi, Maharashtra, India',
  demoNotice:
    'Temporary demo location only — replace with the verified clinic street address before launch.',
  embedUrl:
    'https://maps.google.com/maps?q=Bhiwandi,%20Maharashtra,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bhiwandi%2C%20Maharashtra%2C%20India',
  directionsLabel: 'Get Directions',
};

export const CONTACT_INFO = {
  phonePlaceholder: '[Clinic Phone Number]',
  whatsappPlaceholder: WHATSAPP_CONFIG.placeholderLabel,
  emailPlaceholder: '[clinic-email@placeholder.example]',
  addressPlaceholder: '[Clinic Street Address, City, Postal Code]',
  hoursPlaceholder: '[Mon – Sat • Clinic Hours Placeholder]',
};

export const APPOINTMENT_CONTENT = {
  eyebrow: 'Appointment Request',
  heading: 'Ready to Plan Your Visit?',
  description:
    'Send a demo inquiry below to preview the appointment request flow. No data is transmitted or saved, and no real appointment is booked.',
  demoNotice:
    'Demo Form Only: Submissions are handled locally for preview purposes and do not create a real booking.',
  fields: {
    name: {
      label: 'Patient Name',
      placeholder: 'Enter full name',
    },
    phone: {
      label: 'Phone Number',
      placeholder: 'Enter phone number',
    },
    date: {
      label: 'Preferred Date',
    },
    service: {
      label: 'Preferred Service',
      placeholder: 'Select a service',
    },
  },
  serviceOptions: SERVICES_CONTENT.items.map((service) => ({
    value: service.id,
    label: service.title,
  })),
  submitLabel: 'Submit Appointment Request',
  whatsapp: {
    label: 'Chat on WhatsApp',
    note: `Placeholder: ${WHATSAPP_CONFIG.placeholderLabel}`,
    clickNotice: WHATSAPP_CONFIG.unavailableNotice,
  },
  successTitle: 'Demo Request Received',
  successMessage:
    'Thank you for testing the appointment form. This is a demonstration preview only — no message was sent and no appointment has been scheduled.',
};

export const FOOTER_CONTENT = {
  description: SITE_META.temporaryDescription,
  sectionLinksHeading: 'Explore Sections',
  sectionLinks: [
    { label: '01 · Home', href: '#home' },
    { label: '02 · Featured Services', href: '#services' },
    { label: '03 · Why Choose Us', href: '#why-choose-us' },
    { label: '04 · Dentist Profile', href: '#about' },
    { label: '05 · Testimonials', href: '#testimonials' },
    { label: '06 · Clinic Gallery', href: '#gallery' },
    { label: '07 · Book Appointment', href: '#appointment' },
    { label: '08 · Contact Footer', href: '#footer' },
  ],
  contactHeading: 'Placeholder Contact',
  socialHeading: 'Social Channels (Placeholder)',
  socials: [
    { id: 'instagram', label: 'Instagram (placeholder)', icon: 'Instagram' },
    { id: 'facebook', label: 'Facebook (placeholder)', icon: 'Facebook' },
    { id: 'linkedin', label: 'LinkedIn (placeholder)', icon: 'Linkedin' },
    { id: 'mail', label: 'Email (placeholder)', icon: 'Mail' },
  ],
  copyright: '© 2026 Alshifa Dental Clinic. Demo preview — all content is temporary placeholder data.',
};
