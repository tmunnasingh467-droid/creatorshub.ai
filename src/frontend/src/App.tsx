import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ServicesGrid } from "./components/ServicesGrid";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ServicesGrid />
        <section id="ai-writing" className="sr-only" aria-hidden />
        <section id="ai-images" className="sr-only" aria-hidden />
        <section id="content-creation" className="sr-only" aria-hidden />
        <Gallery />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
