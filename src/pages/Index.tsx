import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, BookOpen, Users, MessageSquare, Shield, Zap, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/dashboard");
      }
    };
    checkAuth();
  }, [navigate]);

  const features = [
    {
      icon: Search,
      title: "Professional Search Engine",
      description: "Access verified information from ArXiv, PubMed, legal databases, and government datasets. No ads, no SEO spam.",
    },
    {
      icon: BookOpen,
      title: "Research Workspace",
      description: "Save, organize, and annotate your discoveries. Create folders, add notes, and build your knowledge library.",
    },
    {
      icon: Users,
      title: "Expert Network",
      description: "Connect with professionals in your field. Join specialized communities and collaborate on research.",
    },
    {
      icon: MessageSquare,
      title: "Direct Messaging",
      description: "Communicate privately with other professionals. Share research, ask questions, and build relationships.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is yours. No tracking, no selling your information. Built with privacy as a core principle.",
    },
    {
      icon: Zap,
      title: "Fast & Reliable",
      description: "Lightning-fast search results powered by Typesense. Find what you need in seconds, not minutes.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              The Knowledge Platform for Professionals
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Search verified research. Organize your knowledge. Connect with experts. All in one privacy-focused platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate("/auth")}
                className="bg-white text-primary hover:bg-white/90 shadow-strong text-lg px-8"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/auth")}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl font-bold mb-4">Built for Professionals</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you're a doctor, engineer, lawyer, scientist, or student — this is your knowledge platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {["Doctors & Medical Professionals", "Engineers & Developers", "Lawyers & Legal Experts", 
              "Scientists & Researchers", "Students & Academics", "Analysts & Consultants"].map((profession, index) => (
              <Card key={profession} className="card-hover animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg">{profession}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A complete ecosystem for professional knowledge management and collaboration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="card-hover animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 gradient-hero rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <Card className="max-w-4xl mx-auto gradient-hero text-white shadow-strong">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl mb-8 text-white/90">
                Join professionals worldwide who are building their knowledge networks
              </p>
              <Button
                size="lg"
                onClick={() => navigate("/auth")}
                className="bg-white text-primary hover:bg-white/90 shadow-medium text-lg px-8"
              >
                Create Your Free Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-6">
          <div className="text-center text-muted-foreground">
            <p className="text-lg font-semibold gradient-hero bg-clip-text text-transparent mb-2">
              KnowledgeHub
            </p>
            <p className="text-sm">
              Professional knowledge platform for the modern world
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
