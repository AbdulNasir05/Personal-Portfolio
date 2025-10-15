import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Linkedin, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <Card className="bg-accent/10 border-accent/30 p-8 mb-12 animate-fade-in">
          <CardContent className="p-0">
            <h3 className="text-3xl font-bold mb-4">Let's Connect on LinkedIn</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm actively growing my professional network and would love to connect with like-minded
              people. Feel free to check my LinkedIn profile and send me a message or invite. I'll
              respond quickly and look forward to meaningful conversations.
            </p>
            <Button className="bg-background text-foreground hover:bg-background/90" onClick={() => open("https://www.linkedin.com/in/abdul-nasir-a32355283/")}>
              <Linkedin className="mr-2 h-5 w-5" />
              View My LinkedIn Profile
            </Button>
          </CardContent>
        </Card>

        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Want to collaborate? Book a meeting or send a message — I'll reply within 48 hours.
        </p>

        <Card className="bg-card border-border max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-base mb-2 block">
                  Your Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  className="bg-input border-border h-12"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-base mb-2 block">
                  Your Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="bg-input border-border h-12"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-base mb-2 block">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Write your message here"
                  className="bg-input border-border min-h-[150px] resize-none"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-white h-14 text-lg">
                <Send className="mr-2 h-5 w-5" />
                Book a Meeting
              </Button>
            </form>

            <p className="text-center text-accent text-sm mt-8">
              Available for internships, freelance projects, and collaborative research.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
