import { CheckCircle2, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Take a Diagnostic Test",
    description: "Start with a quick assessment that identifies your current knowledge level, learning style, and areas that need focus."
  },
  {
    number: "02",
    title: "Get Your Personalized Study Plan",
    description: "Receive a custom learning path designed specifically for you, with targeted lessons and practice materials."
  },
  {
    number: "03",
    title: "Learn with Adaptive AI Lessons",
    description: "Study with intelligent lessons that adapt in real-time to your progress, ensuring optimal learning efficiency."
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in three simple steps and begin your personalized learning journey
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col md:flex-row items-start gap-6 mb-12 group">
                {/* Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-hero flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-background">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow pt-2">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                    <h3 className="text-2xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed ml-9">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex justify-center mb-8">
                  <ArrowRight className="w-8 h-8 text-primary animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Visual Timeline */}
        <div className="max-w-3xl mx-auto mt-16 hidden lg:block">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent -translate-y-1/2" />
            <div className="relative flex justify-between">
              {steps.map((_, index) => (
                <div key={index} className="w-8 h-8 rounded-full bg-background border-4 border-primary shadow-md" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
