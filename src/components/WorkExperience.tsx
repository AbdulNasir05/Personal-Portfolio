import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const WorkExperience = () => {
  const experiences = [
    {
      title: "Computer Vision & AI Intern",
      company: "International Islamic University Malaysia",
      period: "September - October 2025",
      description:
        "Intensive internship in Computer Vision and AI, gaining hands-on experience in building, fine-tuning, and deploying models for real-world applications.",
      achievements: [
        "Fine-tuned CNN and YOLO models for image classification and object detection.",
        "Built interactive GUIs for AI model inference and demonstration.",
        "Implemented real-world projects like waste detection and vehicle counting.",
        "Proficient in PyTorch, OpenCV, Git, HuggingFace, and SOLIDWORKS.",
      ],
    },
    {
      title: "Full-Stack Development Trainee",
      company: "SARS Technology",
      period: "August 2025",
      description:
        "Completed an intensive, project-oriented bootcamp on full-stack development, covering both the MERN stack and REST API development with Spring Boot.",
      achievements: [
        "Gained comprehensive proficiency in the MERN stack (MongoDB, Express.js, React.js, Node.js)",
        "Designed and developed a secure Spring Boot REST API with full CRUD operations for a task management system.",
        "Built and integrated front-end components with back-end services to create a functional full-stack application.",
        "Implemented features including task status tracking with Enums and tested all API endpoints using Postman.",
      ],
    }
  ];

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle">Professional journey & achievements</p>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={exp.title}
              className="bg-card border-border hover:border-accent transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-2xl font-bold">{exp.title}</h3>
                      <span className="text-muted-foreground mt-1 md:mt-0">{exp.period}</span>
                    </div>
                    <p className="text-accent text-lg mb-4">{exp.company}</p>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <div>
                      <p className="font-semibold mb-2">Key Achievements:</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement) => (
                          <li key={achievement} className="flex items-start">
                            <span className="text-accent mr-2">▸</span>
                            <span className="text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
