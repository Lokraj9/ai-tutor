import { Card } from "@/components/ui/card";
import { Brain, BookOpen, MessageSquare, BarChart3, Clock, GraduationCap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Personalized Learning Paths",
    description: "Smart algorithms adapt to your learning style and pace, creating a unique educational journey just for you."
  },
  {
    icon: BookOpen,
    title: "Interactive Lessons & Quizzes",
    description: "Engaging content with interactive elements that make learning fun and effective. Test your knowledge with smart quizzes."
  },
  {
    icon: MessageSquare,
    title: "Real-Time Feedback",
    description: "Get instant feedback on your work. Our AI tutor helps you understand mistakes and improve continuously."
  },
  {
    icon: BarChart3,
    title: "Progress Analytics Dashboard",
    description: "Track your learning journey with detailed analytics. See your strengths, identify areas for improvement."
  },
  {
    icon: Clock,
    title: "24/7 AI Tutor Availability",
    description: "Learn at your own pace, anytime, anywhere. Your personal AI tutor is always ready to help."
  },
  {
    icon: GraduationCap,
    title: "Exam Prep (SEE, +2, IELTS, SAT)",
    description: "Comprehensive preparation for major exams with targeted practice, mock tests, and expert guidance."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-gradient-feature">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Powerful Features for Effective Learning
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to excel in your studies, powered by advanced AI technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card group"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
