import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Free Plan",
    price: "Free",
    description: "Perfect for getting started with AI-powered learning",
    features: [
      "Basic diagnostic test",
      "Limited lesson access",
      "Community support",
      "Progress tracking",
      "3 subjects included"
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Premium Plan",
    price: "NPR 500",
    period: "/month",
    description: "Unlock the full potential of AI-Tutor",
    features: [
      "Unlimited lesson access",
      "All exam preparations (SEE, +2, IELTS, SAT)",
      "24/7 AI tutor support",
      "Advanced analytics dashboard",
      "Unlimited practice tests",
      "Personalized study plans",
      "Download study materials",
      "Priority support"
    ],
    cta: "Start Premium",
    popular: true
  }
];

const Pricing = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-feature">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Affordable Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your learning needs. Start free or unlock premium features.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-8 relative ${plan.popular ? 'border-primary border-2 shadow-lg' : 'border-border'} hover:shadow-xl transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-gradient-hero text-background px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-md">
                    <Star className="w-4 h-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-card-foreground mb-2">{plan.name}</h3>
                <div className="mb-3">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-card-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={scrollToContact}
                className={`w-full ${plan.popular ? 'bg-gradient-hero hover:opacity-90 text-background' : 'bg-primary hover:bg-primary/90 text-primary-foreground'} font-semibold py-6 transition-all duration-300 hover:scale-105`}
                size="lg"
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          All plans include a 7-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
