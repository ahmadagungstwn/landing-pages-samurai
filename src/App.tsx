import { useState, useEffect, useCallback } from "react";
import BackgroundLayer from "@/components/BackgroundLayer";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Initialize AOS after preloader is done
  useEffect(() => {
    if (!loading) {
      AOS.init({
        duration: 1200, // Smooth 1.2s duration
        once: true, // Whether animation should happen only once
        easing: "ease-out-cubic",
      });
    }
  }, [loading]);

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Background */}
      <BackgroundLayer />

      {/* Content */}
      {!loading && (
        <div data-aos="fade-down" data-aos-delay="200">
          <Navbar />
        </div>
      )}

      {/* Hero */}
      <HeroSection />

      {/* Footer */}
      {!loading && (
        <div data-aos="fade-up" data-aos-delay="800">
          <Footer />
        </div>
      )}
    </>
  );
}
