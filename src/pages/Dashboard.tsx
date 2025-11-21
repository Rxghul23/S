import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, BookmarkPlus, ExternalLink, Users, MessageSquare, Home, Loader2 } from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/components/layout/AppLayout";

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
      }
    };
    checkAuth();
  }, [navigate]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error("Please enter a search query");
      return;
    }
    setIsSearching(true);
    // TODO: Implement actual search with Typesense
    setTimeout(() => {
      setIsSearching(false);
      toast.info("Search functionality coming soon - will integrate ArXiv, PubMed APIs");
    }, 1000);
  };

  const demoResults = [
    {
      id: 1,
      title: "Neural Network Optimization Techniques for Deep Learning",
      abstract: "A comprehensive study on gradient descent optimization methods including Adam, RMSprop, and momentum-based approaches for improving convergence in deep neural networks.",
      source: "arXiv",
      authors: ["Smith, J.", "Johnson, M.", "Williams, K."],
      url: "https://arxiv.org",
      tags: ["Machine Learning", "Neural Networks", "Optimization"],
    },
    {
      id: 2,
      title: "Clinical Trial Results: Novel Treatment for Cardiovascular Disease",
      abstract: "Phase III clinical trial demonstrating the efficacy of a new drug compound in reducing cardiovascular events in high-risk patients over a 5-year period.",
      source: "PubMed",
      authors: ["Chen, L.", "Rodriguez, A."],
      url: "https://pubmed.ncbi.nlm.nih.gov",
      tags: ["Medicine", "Cardiology", "Clinical Trial"],
    },
    {
      id: 3,
      title: "Landmark Supreme Court Decision on Data Privacy Rights",
      abstract: "Analysis of recent Supreme Court ruling establishing new precedents for digital privacy rights and their implications for technology companies.",
      source: "Legal Database",
      authors: ["Thompson, R."],
      url: "#",
      tags: ["Law", "Privacy", "Technology"],
    },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Hero Search Section */}
        <div className="text-center space-y-6 py-12">
          <div className="animate-fade-up">
            <h1 className="text-5xl font-bold mb-4 gradient-hero bg-clip-text text-transparent">
              Professional Knowledge Search
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Search verified information from ArXiv, PubMed, legal databases, and more. No ads, no noise, just quality research.
            </p>
          </div>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search papers, articles, cases, datasets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 h-14 text-lg shadow-medium"
              />
              <Button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 btn-hero"
                disabled={isSearching}
              >
                {isSearching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Search
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap gap-2 justify-center">
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">Medicine</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">Engineering</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">AI & ML</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">Law</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">Physics</Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">Biology</Badge>
          </div>
        </div>

        {/* Demo Results */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Featured Research</h2>
          <div className="grid gap-4">
            {demoResults.map((result, index) => (
              <Card
                key={result.id}
                className="card-hover animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{result.source}</Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">{result.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {result.authors.join(", ")}
                      </CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => toast.success("Saved to workspace!")}>
                      <BookmarkPlus className="h-5 w-5" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{result.abstract}</p>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <a href={result.url} target="_blank" rel="noopener noreferrer">
                      View Full Paper <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
