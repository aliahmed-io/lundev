import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import FeaturedCollections from "@/components/FeaturedCollections";
import ExperienceTexture from "@/components/ExperienceTexture";
import DesignerShowcase from "@/components/DesignerShowcase";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import SocialProofBadge from "@/components/SocialProofBadge";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#010101] text-[#eee]">
      <Header />
      <HeroSlider />
      <div className="section-divider w-full" />
      <FeaturedCollections />
      <div className="section-divider w-full" />
      <ExperienceTexture />
      <div className="section-divider w-full" />
      <DesignerShowcase />
      <div className="section-divider w-full" />
      <Testimonials />
      <Newsletter />
      <Footer />
      <BackToTop />
      <SocialProofBadge />
    </main>
  );
}
