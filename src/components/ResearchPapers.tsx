import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, ExternalLink } from "lucide-react";

const ResearchPapers = () => {
  const papers = [
    {
      title:
        "Fuel Cell-Based Breathlyzer Ignition System for Motorcycles.",
      icon: BookOpen,
      url: "../../public/Research-Paper.pdf"
    },
  ];

  return (
    <section id="research" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Research Papers</h2>
        <p className="section-subtitle">Published papers and studies you can view here</p>

        <div className="grid md:grid-cols-2 gap-8">
          {papers.map((paper, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-accent transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold leading-tight">{paper.title}</h3>
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white" onClick={() => open(paper.url)}>
                  View my research
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchPapers;
