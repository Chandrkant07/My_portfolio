import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Brain, Globe, Server, Smartphone } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe className="h-6 w-6" />,
      skills: [
        { name: "React/Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "JavaScript", level: 90 },
      ]
    },
    {
      title: "Backend Development",
      icon: <Server className="h-6 w-6" />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Python", level: 90 },
        { name: "Express.js", level: 80 },
        { name: "FastAPI", level: 75 },
      ]
    },
    {
      title: "Database & Tools",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "Redis", level: 70 },
        { name: "Docker", level: 75 },
      ]
    },
    {
      title: "AI/ML & Data Science",
      icon: <Brain className="h-6 w-6" />,
      skills: [
        { name: "TensorFlow", level: 80 },
        { name: "PyTorch", level: 75 },
        { name: "Scikit-learn", level: 85 },
        { name: "Pandas/NumPy", level: 90 },
      ]
    },
    {
      title: "Blockchain & Web3",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "Solidity", level: 75 },
        { name: "Web3.js", level: 70 },
        { name: "Ethereum", level: 75 },
        { name: "Smart Contracts", level: 70 },
      ]
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="h-6 w-6" />,
      skills: [
        { name: "React Native", level: 75 },
        { name: "Flutter", level: 70 },
        { name: "Firebase", level: 80 },
        { name: "Mobile UI/UX", level: 75 },
      ]
    },
  ];

  const certifications = [
    "1st Position in 6th Technovation Hackathon 2025 Conducted by Sharda University.",
    "Finalist in Smart India Hackathon 2023 by Govt. of India",
    "Finalists in CyberHack Hackathon 2025 Conducted by CyberPolice of Nagpur at IIM Nagpur",
    "1st Prize at University Level Hackathon 2025 in our University, Gunupur, Odisha"
  ];

  // Carousel autoplay plugin
  const autoplay = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience
          </h2>
        </div>

        {/* Experience List - Horizontal with Graphics and Colors */}
        <div className="max-w-4xl mx-auto mb-16 flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {/* Web Developer Intern */}
          <div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-300 dark:from-blue-900 dark:to-blue-700 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center">
            <span className="mb-3 text-blue-700 dark:text-blue-200">
              <svg width="40" height="40" fill="none" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#2563eb"/><path d="M7 17V7h10v10H7zm2-8v6h6V9H9z" fill="#fff"/></svg>
            </span>
            <h3 className="text-2xl font-semibold mb-1">Web Developer Intern</h3>
            <div className="text-muted-foreground mb-1">Indian Railways</div>
            <div className="text-muted-foreground mb-1">Bhubaneswar, Odisha</div>
            <div className="text-muted-foreground mb-2">May 2025 – July 2025</div>
          </div>

          {/* Cyber Security Trainee */}
          <div className="flex-1 bg-gradient-to-br from-pink-100 to-pink-300 dark:from-pink-900 dark:to-pink-700 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center">
            <span className="mb-3 text-pink-700 dark:text-pink-200">
              <svg width="40" height="40" fill="none" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#db2777"/><path d="M12 7a5 5 0 015 5v2a5 5 0 01-10 0v-2a5 5 0 015-5zm0 2a3 3 0 00-3 3v2a3 3 0 006 0v-2a3 3 0 00-3-3z" fill="#fff"/></svg>
            </span>
            <h3 className="text-2xl font-semibold mb-1">Cyber Security Trainee</h3>
            <div className="text-muted-foreground mb-1">CYBERYAAN</div>
            <div className="text-muted-foreground mb-1">Remote</div>
            <div className="text-muted-foreground mb-2">Nov 2023 – Dec 2023</div>
          </div>
        </div>

        {/* Certifications Carousel */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-8">Certifications & Achievements</h3>
          <div className="max-w-xl mx-auto">
            <Carousel opts={{ loop: true }} plugins={[autoplay.current]} className="relative">
              <CarouselContent>
                {certifications.map((cert, index) => (
                  <CarouselItem key={cert} className="flex items-center justify-center h-40">
                    <Badge
                      variant="secondary"
                      className="px-8 py-6 text-lg bg-primary/10 text-primary border border-primary/20 shadow-lg cursor-pointer select-none"
                    >
                      {cert}
                    </Badge>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;