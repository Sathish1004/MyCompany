export const metadata = {
  title: "Prolync - Transform Your Campus with Digital Education Solutions",
  description: "All-in-one digital platform for colleges, universities, and students. Streamline operations with our cloud-based ERP, LMS, and career management system. Join leading institutions revolutionizing education.",
  keywords: "digital education solutions, cloud-based education software, unified platform for universities, student success tools, education ERP system, learning management system, campus management software, student workspace platform",
};

import HeroHome from "@/components/hero-home";
import PainPointsSection from "@/components/pain-points-section";
import AboutSection from "@/components/about-section";
import ProductsSection from "@/components/products-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  return (
    <main id="main-content" role="main">
      <HeroHome />
      <PainPointsSection />
      <AboutSection />
      <ProductsSection />
      <ContactSection />
    </main>
  );
}
