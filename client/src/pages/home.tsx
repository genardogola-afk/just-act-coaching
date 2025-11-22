import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import PricingComparison from "@/components/PricingComparison";
import HowItWorks from "@/components/HowItWorks";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import coachImage from '@assets/generated_images/brian_ogola_medium_close-up.png';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <IntroSection
        name="Brian Ogola"
        bio="Brian Ogola is a celebrated Kenyan film, television, and stage actor whose career has spanned over a decade. His work has earned international recognition, including roles in 'Kati Kati' (nominated for Best Foreign Language Film at the 90th Academy Awards) and 'Neophobia' (selected for the 70th Cannes Film Festival). With numerous accolades including Best Male Performance at the Kenya Theatre Awards, Brian is committed to using storytelling as a platform for advocacy and change, helping aspiring actors develop authentic performances that resonate with audiences worldwide."
        imageSrc={coachImage}
      />
      <ServicesShowcase />
      <PricingComparison />
      <HowItWorks />
      <ContactCTA />
      <Footer />
    </div>
  );
}
