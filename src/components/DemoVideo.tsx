import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const DemoVideo = () => {
  return (
    <section id="demo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-hero/10 backdrop-blur-sm border border-primary/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI Technology Demo</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Experience AI-Powered Learning
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how our advanced AI personalizes your learning journey and adapts to your unique needs in real-time
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="overflow-hidden border-border shadow-lg">
            <div className="relative aspect-video bg-gradient-hero">
              {/* Video Container */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Replace the src with your actual video URL */}
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/kCc8FmEb1nY"
                  title="AI-Tutor - Personalized Learning Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                
                {/* Fallback play button overlay (visible before video loads) */}
                {/* <div className="absolute inset-0 flex items-center justify-center bg-gradient-hero">
                  <div className="w-20 h-20 rounded-full bg-background/20 backdrop-blur-sm border-2 border-background flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer group">
                    <Play className="w-10 h-10 text-background ml-1 group-hover:text-accent transition-colors" />
                  </div>
                </div> */}
              </div>
            </div>

            <div className="p-6 bg-card">
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">3:45</div>
                  <div className="text-sm text-muted-foreground">Demo Duration</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary mb-1">AI Demo</div>
                  <div className="text-sm text-muted-foreground">Live AI Features</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-1">Real-Time</div>
                  <div className="text-sm text-muted-foreground">Adaptive Learning</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">Student POV</div>
                  <div className="text-sm text-muted-foreground">User Experience</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Key Highlights */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                AI Features Demonstrated
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Smart Personalization:</strong> AI analyzes learning style</li>
                <li>• <strong>Adaptive Questioning:</strong> Difficulty adjusts in real-time</li>
                <li>• <strong>Instant Feedback:</strong> Immediate explanations and corrections</li>
                <li>• <strong>Progress Analytics:</strong> AI-driven insights and recommendations</li>
              </ul>
            </Card>

            <Card className="p-6 border-border hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                What You'll See
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>Diagnostic Assessment:</strong> AI evaluates knowledge level</li>
                <li>• <strong>Custom Study Plan:</strong> Generated based on strengths/weaknesses</li>
                <li>• <strong>Interactive Lesson:</strong> AI tutor guides through concepts</li>
                <li>• <strong>24/7 Availability:</strong> Learn anytime, anywhere</li>
              </ul>
            </Card>
          </div>

          {/* AI Technology Highlights */}
          <Card className="p-8 mt-8 bg-gradient-hero/5 border-primary/20">
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Powered by Advanced AI Technology
              </h3>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Our platform uses cutting-edge artificial intelligence to create a truly personalized learning experience. 
                The AI continuously learns from your interactions, adapting lesson difficulty, pace, and teaching style to match your unique needs.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DemoVideo;
