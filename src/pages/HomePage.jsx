import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx';
import HeroSection from '../sections/HeroSection.jsx';
import FeaturedServices from '../sections/FeaturedServices.jsx';
import WhyChooseUs from '../sections/WhyChooseUs.jsx';
import DentistIntroduction from '../sections/DentistIntroduction.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import ClinicGallery from '../sections/ClinicGallery.jsx';
import AppointmentCTA from '../sections/AppointmentCTA.jsx';

/* Single-page Demo Website — Exactly 8 Sections */
function HomePage() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Navbar />

      <main>
        {/* Section 01 – Hero */}
        <HeroSection />

        {/* Section 02 – Featured Services */}
        <FeaturedServices />

        {/* Section 03 – Why Choose Us */}
        <WhyChooseUs />

        {/* Section 04 – Dentist Introduction */}
        <DentistIntroduction />

        {/* Section 05 – Patient Testimonials */}
        <Testimonials />

        {/* Section 06 – Clinic Gallery Preview */}
        <ClinicGallery />

        {/* Section 07 – Appointment CTA */}
        <AppointmentCTA />
      </main>

      {/* Section 08 – Footer */}
      <Footer />

      {/* Floating WhatsApp Contact Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default HomePage;
