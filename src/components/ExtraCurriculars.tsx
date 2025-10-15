import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const ExtraCurriculars = () => {
  const experiences = [
    {
      title: "Programming Mentor",
      Organization: "Microsoft Student Club | LIET",
      period: "March 2025 - Present",
      description:
        "Spearheaded technical initiatives and event logistics as a Programming Mentor, from contest lifecycle management to multi-event execution.",
      achievements: [
        "Spearheaded the 'Code2Skill' initiative, managing the full lifecycle of technical contest  from concept to execution.",
        "Orchestrated 5+ technical events, driving planning and participant engagement.",
        "Managed ACE Engineers Event logistics: registration, two-round problem design, and judging.",
      ],
    },
    {
      title: "Chess Captain",
      Organization: "Sports Department | LIET",
      period: "July 2024 - Present",
      description:
        "Led the college chess team to strategic victories and tournament success, fostering teamwork and competitive excellence.",
      achievements: [
        "Led the college chess team in inter-collegiate tournaments, fostering strategic planning and collaborative problem-solving.",
        "Organized team practice sessions and training workshops to enhance team performance and tactical skills.",
        "Led the college chess team to a 4th place finish in the All State Inter-Collegiate Tournament at CBIT.",
      ],
    }
  ];

  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Leadership & Extracurriculars Activities</h2>
        <p className="section-subtitle">Leadership roles, responsibilities, and key contributions</p>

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
                    <p className="text-accent text-lg mb-4">{exp.Organization}</p>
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

export default ExtraCurriculars;
