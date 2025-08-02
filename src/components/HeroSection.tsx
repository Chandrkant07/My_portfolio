import { Button } from "@/components/ui/button";
import { Download, Mail, Github, Linkedin, Instagram } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-primary-glow/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="gradient-text">
              Chandrakanta Jena
            </span>
          </h1>
        </div>
        
        <div className="fade-in-delay-1">
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Aspiring Software Developer & AI Enthusiast
          </p>
          <p className="text-lg text-muted-foreground/80 mb-12 max-w-xl mx-auto">
            B.Tech CSE Student passionate about building innovative solutions 
            with cutting-edge technology
          </p>
        </div>

        <div className="fade-in-delay-2 flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="btn-primary px-8 py-6 text-lg">
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </Button>
          <Button variant="outline" size="lg" className="btn-outline px-8 py-6 text-lg">
            <Mail className="mr-2 h-5 w-5" />
            Contact Me
          </Button>
        </div>

        <div className="fade-in-delay-3 flex justify-center gap-6">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-card/50 backdrop-blur-sm hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <Github className="h-6 w-6" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-card/50 backdrop-blur-sm hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-card/50 backdrop-blur-sm hover:bg-primary/20 transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <Instagram className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;