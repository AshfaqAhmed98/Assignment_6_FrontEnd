import { HeroSlideshow } from "@/components/layout/hero-slideshow";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { EquipmentCategories } from "@/components/equipment/equipment-categories";
import { CustomerReviews } from "@/components/equipment/customer-reviews";
import { FeaturedEquipment } from "@/components/equipment/featured-equipment";
import { HowItWorks } from "@/components/equipment/how-it-works";
import { RecentlyAdded } from "@/components/equipment/recently-added";
import { WhyChooseUs } from "@/components/equipment/why-choose-us";
import { AboutSection } from "@/components/layout/about-section";
import { ContactSection } from "@/components/layout/contact-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlideshow />
        <FeaturedEquipment />
        <EquipmentCategories />
        <WhyChooseUs />
        <CustomerReviews />
        <RecentlyAdded />
        <HowItWorks />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
