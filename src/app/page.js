import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionVision from "@/components/MissionVision";
import CoreValues from "@/components/CoreValues";
import Partner from "@/components/Partner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      {/* <div>Gooseberry Innovation</div> */}
      <Navbar />
      <HeroSection />
      <MissionVision />
      <CoreValues />
      <Partner />
      <Footer />
    </div>
  );
}
