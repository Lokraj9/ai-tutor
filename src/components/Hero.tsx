import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-background/20 backdrop-blur-sm border border-background/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-background">AI-Powered Learning Platform</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            AI-Tutor
          </h1>
          
          {/* Tagline */}
          <p className="text-2xl md:text-3xl text-background/90 mb-8 font-light animate-fade-in-up animation-delay-200">
            Learn Smarter. Learn Faster. Learn Your Way.
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-background/80 mb-12 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Personalized AI tutoring designed for Nepalese students. Master SEE, +2, IELTS, SAT, and more with adaptive learning technology.
          </p>

          {/* CTA Button */}
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up animation-delay-400"
          >
            Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto animate-fade-in-up animation-delay-500">
            <div className="text-center">
              <div className="text-4xl font-bold text-background mb-2">24/7</div>
              <div className="text-background/80">AI Tutor Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-background mb-2">100%</div>
              <div className="text-background/80">Personalized</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-background mb-2">6+</div>
              <div className="text-background/80">Exam Preparations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 82.5C1200 85 1320 80 1380 77.5L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
