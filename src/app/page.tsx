import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HotelsSection from "@/components/HotelsSection";
import StatsSection from "@/components/StatsSection";
import ArticlesSection from "@/components/ArticlesSection";
import PlacesSection from "@/components/PlacesSection";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import SocialSection from "@/components/SocialSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <HotelsSection />
        <StatsSection />
        <ArticlesSection />
        <PlacesSection />
        <FAQSection />
        <TestimonialsSection />
        <ContactSection />
        <SocialSection />
      </main>
      <Footer />
    </>
  );
}
