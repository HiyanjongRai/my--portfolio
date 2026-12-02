import { HeroSection } from '@/components/ui/hero-section';
import { Header } from '@/components/ui/header';
import AboutIntro from '@/components/AboutIntro';
import FeaturedMoments from '@/components/FeaturedMoments';
import SocialPresence from '@/components/SocialPresence';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import FloatingMobileNav from '@/components/FloatingMobileNav';

export default function Home() {
  return (
    <main className="relative bg-white">
      <ScrollProgress />
      <Header />
      <HeroSection />
      <AboutIntro />
      <FeaturedMoments />
      <SocialPresence />
      <Contact />
      <Footer />
      <FloatingMobileNav />
    </main>
  );
}
