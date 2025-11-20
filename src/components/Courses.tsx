import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, BarChart, Users, ArrowRight } from "lucide-react";

interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  duration: string;
  students: string;
  lessons: number;
  description: string;
  price: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "SEE Preparation - Complete Package",
    category: "SEE",
    level: "Beginner",
    duration: "6 months",
    students: "1,200+",
    lessons: 180,
    description: "Comprehensive SEE exam preparation covering all subjects with AI-powered personalized learning paths.",
    price: "Free"
  },
  {
    id: 2,
    title: "+2 Science - Physics Mastery",
    category: "+2",
    level: "Intermediate",
    duration: "4 months",
    students: "850+",
    lessons: 120,
    description: "In-depth Physics course for +2 students with interactive simulations and real-time problem solving.",
    price: "Premium"
  },
  {
    id: 3,
    title: "IELTS Speaking & Writing Excellence",
    category: "IELTS",
    level: "All Levels",
    duration: "3 months",
    students: "2,500+",
    lessons: 90,
    description: "Master IELTS speaking and writing with AI feedback, band score prediction, and personalized practice.",
    price: "Premium"
  },
  {
    id: 4,
    title: "SAT Math - Score 800",
    category: "SAT",
    level: "Advanced",
    duration: "3 months",
    students: "600+",
    lessons: 100,
    description: "Achieve perfect SAT Math scores with adaptive practice, detailed explanations, and test-taking strategies.",
    price: "Premium"
  },
  {
    id: 5,
    title: "+2 Management - Complete Course",
    category: "+2",
    level: "Intermediate",
    duration: "5 months",
    students: "950+",
    lessons: 150,
    description: "Full +2 Management curriculum with business case studies and practical applications.",
    price: "Premium"
  },
  {
    id: 6,
    title: "IELTS Listening & Reading Mastery",
    category: "IELTS",
    level: "All Levels",
    duration: "2 months",
    students: "1,800+",
    lessons: 60,
    description: "Improve your IELTS listening and reading scores with AI-powered practice tests and strategies.",
    price: "Free"
  }
];

const categories = ["All", "SEE", "+2", "IELTS", "SAT"];

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCourses = selectedCategory === "All"
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="courses" className="py-20 bg-gradient-feature">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Course Catalog
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive courses designed for Nepalese students
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              className={selectedCategory === category 
                ? "bg-gradient-hero text-background hover:opacity-90" 
                : "hover:border-primary"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card group">
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  {course.category}
                </Badge>
                <Badge variant={course.price === "Free" ? "secondary" : "default"}>
                  {course.price}
                </Badge>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                {course.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {course.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span className="text-muted-foreground">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span className="text-muted-foreground">{course.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">{course.students} students</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <BarChart className="w-4 h-4 text-secondary" />
                  <span className="text-muted-foreground">{course.level}</span>
                </div>
              </div>

              {/* CTA */}
              <Button 
                onClick={scrollToContact}
                className="w-full bg-gradient-hero hover:opacity-90 text-background group-hover:scale-105 transition-transform"
              >
                Enroll Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for?
          </p>
          <Button 
            onClick={scrollToContact}
            variant="outline" 
            className="hover:border-primary hover:text-primary"
          >
            Request a Custom Course
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
