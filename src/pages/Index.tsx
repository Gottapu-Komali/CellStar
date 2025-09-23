import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ScienceSection from "@/components/ScienceSection";
import ProductsSection from "@/components/ProductsSection";
import ResearchSection from "@/components/ResearchSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ScienceSection />
      <ProductsSection />
      <ResearchSection />
      <Footer />
    </main>
  );
};

export default Index;
