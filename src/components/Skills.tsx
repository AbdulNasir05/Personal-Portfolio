import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  percentage: number;
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillsData: Skill[][] = [
    [
      { name: "Python", percentage: 95 },
      { name: "Java", percentage: 93 },
      { name: "C++", percentage: 90 },
      { name: "HTML+ CSS + Javascript", percentage: 95 },
      { name: "Node js", percentage: 85 },
      { name: "React", percentage: 90 },
    ],
    [
      { name: "PyTorch", percentage: 90 },
      { name: "OpenCV", percentage: 90 },
      { name: "Streamlit", percentage: 85 },
      { name: "Computer Vision", percentage: 90 },
      { name: "TensorFlow", percentage: 85 },
      { name: "Natural Language Processing", percentage: 87 },
    ],
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding bg-secondary/30" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Core tools & technologies I use</p>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
          {skillsData.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-8">
              {column.map((skill, index) => (
                <div key={skill.name} className="animate-fade-in" style={{ animationDelay: `${(columnIndex * 6 + index) * 0.1}s` }}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-accent font-semibold">{skill.percentage}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-accent rounded-full transition-all duration-1500 ease-out ${
                        isVisible ? "animate-progress" : "w-0"
                      }`}
                      style={{
                        width: isVisible ? `${skill.percentage}%` : "0%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
