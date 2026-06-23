import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CheeseDairy from "@/components/CheeseDairy";
import SignatureDishes from "@/components/SignatureDishes";
import Menu from "@/components/Menu";
import Breakfasts from "@/components/Breakfasts";
import Bakery from "@/components/Bakery";
import BarSection from "@/components/BarSection";
import Gallery from "@/components/Gallery";
import Experience from "@/components/Experience";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <CheeseDairy />
      <SignatureDishes />
      <Menu />
      <Breakfasts />
      <Bakery />
      <BarSection />
      <Gallery />
      <Experience />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
