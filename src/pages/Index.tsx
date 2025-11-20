import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DemoVideo from "@/components/DemoVideo";
import Courses from "@/components/Courses";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <DemoVideo />
      <Courses />
      <HowItWorks />
      <About />
      <Pricing />
      <Contact />
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Index;
