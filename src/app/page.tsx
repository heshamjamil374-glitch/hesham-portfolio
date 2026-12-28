import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Background } from "@/components/layout/Background";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Hero } from "@/components/sections/hero/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { FranchiseInsights } from "@/components/sections/FranchiseInsights";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Connect } from "@/components/sections/Connect";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Background />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative flex-1">
        <Hero />
        <About />
        <Services />
        <Projects />
        <FranchiseInsights />
        <Experience />
        <Skills />
        <Connect />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
