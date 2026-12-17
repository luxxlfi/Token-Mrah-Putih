import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Principles from "@/components/sections/Principles";
import Tokenomics from "@/components/sections/Tokenomics";
import HowItWorks from "@/components/sections/HowItWorks";
import Security from "@/components/sections/Security";
import BurnDay from "@/components/sections/BurnDay";
import Roadmap from "@/components/sections/Roadmap";
import FAQ from "@/components/sections/FAQ";
import Documents from "@/components/sections/Documents";
import Footer from "@/components/sections/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Principles />
        <Tokenomics />
        <HowItWorks />
        <Security />
        <BurnDay />
        <Roadmap />
        <FAQ />
        <Documents />
      </main>
      <Footer />
    </>
  );
}
