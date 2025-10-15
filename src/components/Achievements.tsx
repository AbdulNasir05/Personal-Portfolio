import { Award } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      text: "Secured top positions in national and industry-level professional hackathons:",
    },
    {
      text: "Internship: Developed an AI-powered waste detection system at the Center of Unmanned Technologies (CUTe), International Islamic University Malaysia.",
      highlight: "Developed an AI-powered waste detection system at the Center of Unmanned Technologies (CUTe), International Islamic University Malaysia.",
    },
    {
      text: "Research & Publications: Authored scholarly papers in preparation for academic volumes.",
      highlight: "Authored scholarly papers in preparation for academic volumes.",
    },
  ];

  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Achievements</h2>

        <div className="space-y-6 mt-12">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <p className="text-lg text-muted-foreground pt-2">
                {achievement.highlight ? (
                  <>
                    {achievement.text.split(achievement.highlight)[0]}
                    <span className="text-accent">{achievement.highlight}</span>
                    {achievement.text.split(achievement.highlight)[1]}
                  </>
                ) : (
                  achievement.text
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
