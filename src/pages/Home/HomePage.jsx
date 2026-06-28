import Navbar from '../../components/layout/Navbar';
import HeroSection from '../../components/home/HeroSection';
import StatsSection from '../../components/home/StatsSection';
import FeaturesSection from '../../components/home/FeaturesSection';
import DashboardPreview from '../../components/home/DashboardPreview';
import WhyChoose from '../../components/home/WhyChoose';
import TestimonialsSection from '../../components/home/TestimonialsSection';
import TrustedBy from '../../components/home/TrustedBy';
import FaqSection from '../../components/home/FaqSection';
import CtaSection from '../../components/home/CtaSection';
import Footer from '../../components/layout/Footer';

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <DashboardPreview />
        <WhyChoose />
        <TestimonialsSection />
        <TrustedBy />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
