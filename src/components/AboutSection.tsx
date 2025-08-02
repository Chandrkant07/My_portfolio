import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import profilePhoto from "@/assets/profile-photo.jpg";

const AboutSection = () => {
  const skills = [
    "Python", "JavaScript", "React", "TypeScript", "Node.js", 
    "AI/ML", "TensorFlow", "Blockchain", "MongoDB", "PostgreSQL",
    "Docker", "Git", "Linux", "AWS", "Next.js"
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            👋 Hello! I'm Chandrakanta Jena, hailing from Bhubaneswar, Odisha - the temple city. Currently, I'm pursuing a Bachelor's of Technology in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-30 animate-pulse" />
              <img
                src={profilePhoto}
                alt="Chandrakanta Jena"
                className="relative w-80 h-80 rounded-full object-cover border-4 border-primary/20 shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <Card className="card-hover border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">
                  B.Tech Computer Science Engineering Student
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  💻 Proficient in Python Programming, I possess a fervent interest in Android and Web Development. I've actively participated in numerous College Internal Hackathons, refining my skills and expertise. Proud to have been a Finalist in SMART INDIA HACKATHON 2023, where I showcased my capabilities in web development.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Let's connect and explore the endless possibilities in the world of technology! 🚀
                </p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <div>
              <h4 className="text-xl font-semibold mb-4">Achievements</h4>
              <ul className="list-disc list-inside text-lg text-muted-foreground space-y-2">
                <li>Summer intern @IndianRailways</li>
                <li>Cyberhack 2K25 Finalist IIM NAGPUR</li>
                <li>SIH'2023 Finalist🏅</li>
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-xl font-semibold mb-4">Technical Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-300 hover:scale-105"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;