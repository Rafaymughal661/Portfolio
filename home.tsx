import Navbar from "@/components/ui/navbar";
import Hero from "@/components/sections/hero";
import Skills from "@/components/sections/skills";
import Portfolio from "@/components/sections/portfolio";
import CaseStudies from "@/components/sections/case-studies";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import Footer from "@/components/ui/footer";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />
      <Skills />
      <Portfolio />
      <CaseStudies />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
