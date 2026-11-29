import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { EngagementsSection } from "@/components/EngagementsSection";
import { FailureContrastSection } from "@/components/FailureContrastSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PolicyGateLab } from "@/components/PolicyGateLab";
import { TrackRecordSection } from "@/components/TrackRecordSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FailureContrastSection />
        <PolicyGateLab />
        <CaseStudiesSection />
        <EngagementsSection />
        <TrackRecordSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
