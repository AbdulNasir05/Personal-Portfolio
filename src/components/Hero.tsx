import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex items-center section-padding pt-32">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-4 mb-8 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-2xl font-bold">
            A
          </div>
          <div>
            <h2 className="text-2xl font-bold">Abdul Nasir</h2>
            <p className="text-muted-foreground">Full Stack & AI Enthusiast • Hyderabad, Telangana</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Hi, I'm <br />
              <span className="text-accent">Abdul Nasir.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Building my path as a Full Stack Developer with a touch of AI <br/>I craft smart, data-driven solutions that blend creativity, logic, and real-world impact — creating web experiences that think, learn, and perform.
              </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white" onClick={() => open("https://www.github.com/AbdulNasir05")}>
                <Github className="mr-2 h-5 w-5" />
                View GitHub
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-white"
                onClick={() => open("https://www.linkedin.com/in/abdul-nasir-a32355283")}
              >
                <Linkedin className="mr-2 h-5 w-5" />
                Connect on LinkedIn
              </Button>
            </div>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ height:"500px"}}>
              <img
                src="/photo.jpeg"
                alt="Professional portrait"
                className="w-full absolute"
                style={{top: "-145px"}}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
