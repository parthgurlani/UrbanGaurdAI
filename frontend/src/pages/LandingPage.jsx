import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import HowItWorks from '../sections/HowItWorks';
import CTASection from '../sections/CTASection';
import Footer from '../sections/Footer';

export default function LandingPage() {
  return (
    <>
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer variant="landing" />
    </>
  );
}
