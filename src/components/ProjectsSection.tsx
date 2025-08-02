import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "JTS3 Water Sanitation System",
      description: "Water sanitation management system built with modern web technologies. A comprehensive solution for water quality monitoring and sanitation management with real-time tracking.",
      image: project1,
      technologies: ["TypeScript", "React", "Node.js", "StackBlitz"],
      githubLink: "https://github.com/Chandrkant07/JTS3-WATER-SANITATION-",
      liveLink: "https://github.com/Chandrkant07/JTS3-WATER-SANITATION-",
    },
    {
      id: 2,
      title: "Railway Management System",
      description: "Modern railway ticket management system built with TypeScript. Features include ticket booking, seat reservation, and real-time train tracking with responsive UI.",
      image: project2,
      technologies: ["TypeScript", "React", "Node.js", "Database"],
      githubLink: "https://github.com/Chandrkant07/MTMS_railways",
      liveLink: "https://github.com/Chandrkant07/MTMS_railways",
    },
    {
      id: 3,
      title: "AI OneStop - All-in-One AI Tools",
      description: "Comprehensive AI tools platform providing multiple AI services in one place. Built with TypeScript and modern web technologies for seamless user experience.",
      image: project3,
      technologies: ["TypeScript", "React", "AI APIs", "Next.js"],
      githubLink: "https://github.com/Chandrkant07/AiOnestop_allin1AiTools",
      liveLink: "https://github.com/Chandrkant07/AiOnestop_allin1AiTools",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="card-hover group overflow-hidden border-primary/20"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="text-xs bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 btn-outline"
                    asChild
                  >
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 btn-primary"
                    asChild
                  >
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="btn-outline">
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;