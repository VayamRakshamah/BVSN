import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import CTA from "@/components/home/CTA";
import Gallery from "@/components/home/Gallery";
import Statistics from "@/components/home/Statistics";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CTA />
      <Gallery />
      <Statistics />
      <Contact />
    </>
  );
}

