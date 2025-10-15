import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "HunarBaazar: Gig Platform for Rural Artisans",
      description: "A gig platform connecting rural artisans directly with customers for job matching, booking, and chat to eliminate middlemen.",
      image: "https://4.imimg.com/data4/NW/MH/ANDROID-23660541/product-500x500.jpeg",
      tags: ["MongoDB", "Express js", "React","Node js","Cloudinary"],
      url: "https://github.com/AbdulNasir05/HunarBazaar"
    },
    {
      title: "AI Waste Detection and Classification System using YOLOv8",
      description: "A YOLOv8-powered intelligent waste detection system that classifies recyclable materials from static images through a Streamlit interface, trained on the TACO dataset.",
      image: "/wastebins.jpg",
      tags: ["ObjectDetection", "Computer Vision", "YOLOv8","Streamlit","Waste Classification"],
      url: "https://github.com/AbdulNasir05/Waste-AI-Detector"
    },
    {
      title: "Real-Time Stock Market Dashboard",
      description: "Streamlit dashboard for real-time stock analysis — price movements, candlestick charts, and technical indicators (MA, RSI).",
      image: "https://img.freepik.com/premium-photo/green-red-arrow-trend-stock-market-display_508191-13870.jpg",
      tags: ["Python", "Streamlit", "Pandas","Plotly","Docker","Alpha Vantage API","Data Visualization"],
      url: "https://github.com/AbdulNasir05/Real-Time-Stock-Market-Dashboard"
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">End-to-end projects — code & deployment</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="bg-card border-border hover:border-accent transition-all duration-300 overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-white" onClick={() => open(project.url)}>
                  View Project
                  <ExternalLink className="ml-2 h-4 w-4"  />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
