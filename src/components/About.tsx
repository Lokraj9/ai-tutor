import { Card } from "@/components/ui/card";
import { Target, Heart, Zap, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Main Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                About AI-Tutor
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">AI-Tutor</strong> is an innovative online learning platform built in Nepal, using AI to personalize lessons for each student, making quality education accessible and affordable.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We believe every student deserves access to world-class education, tailored to their unique learning needs. Our platform combines cutting-edge AI technology with deep understanding of Nepalese curriculum to deliver exceptional learning experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether you're preparing for SEE, +2, IELTS, or SAT exams, our AI-powered platform adapts to your pace, identifies your strengths and weaknesses, and creates a personalized path to academic success.
              </p>
            </div>

            {/* Right Column - Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Focused</h3>
                <p className="text-sm text-muted-foreground">Targeted learning for maximum results</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Student-First</h3>
                <p className="text-sm text-muted-foreground">Your success is our priority</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Innovative</h3>
                <p className="text-sm text-muted-foreground">Latest AI technology for learning</p>
              </Card>

              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">Accessible</h3>
                <p className="text-sm text-muted-foreground">Quality education for everyone</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
