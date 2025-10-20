import Navbar from "features/navbar/Navbar";
import About from "features/about/About";
import Pricing from "features/pricing/Pricing";
import Testimonials from "features/testimonials/Testimonials";
import FAQ from "features/faqs/FAQ";
import Contact from "features/contact/Contact";
import Footer from "features/footer/Footer";
import Hero from "features/hero/Hero";
import Modules from "features/modules/Modules";

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Modules />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

export default LandingPage;
