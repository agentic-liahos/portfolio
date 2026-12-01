import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { EngagementsSection } from "@/components/EngagementsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { TrackRecordSection } from "@/components/TrackRecordSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CaseStudiesSection />
        <EngagementsSection />
        <TrackRecordSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
