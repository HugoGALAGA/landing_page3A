import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Architecture from "@/components/Architecture";
import Technologies from "@/components/Technologies";
import GameSection from "@/components/GameSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Architecture />
      <Technologies />
      <GameSection />
      <Footer />
    </div>
  );
};

export default Index;
