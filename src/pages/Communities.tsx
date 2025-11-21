import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/components/layout/AppLayout";

const Communities = () => {
  const [communities, setCommunities] = useState<any[]>([]);
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      fetchCommunities();
    };
    checkAuth();
  }, [navigate]);

  const fetchCommunities = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const [communitiesRes, membershipsRes] = await Promise.all([
        supabase.from("communities").select("*").order("member_count", { ascending: false }),
        supabase.from("community_members").select("community_id").eq("user_id", session.user.id),
      ]);

      if (communitiesRes.data) setCommunities(communitiesRes.data);
      if (membershipsRes.data) {
        setJoinedCommunities(new Set(membershipsRes.data.map(m => m.community_id)));
      }
    } catch (error: any) {
      toast.error("Failed to load communities");
    } finally {
      setIsLoading(false);
    }
  };

  const joinCommunity = async (communityId: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase.from("community_members").insert({
        community_id: communityId,
        user_id: session.user.id,
      });

      if (error) throw error;

      toast.success("Joined community!");
      setJoinedCommunities(new Set([...joinedCommunities, communityId]));
    } catch (error: any) {
      toast.error("Failed to join community");
    }
  };

  const leaveCommunity = async (communityId: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase
        .from("community_members")
        .delete()
        .eq("community_id", communityId)
        .eq("user_id", session.user.id);

      if (error) throw error;

      toast.success("Left community");
      const newJoined = new Set(joinedCommunities);
      newJoined.delete(communityId);
      setJoinedCommunities(newJoined);
    } catch (error: any) {
      toast.error("Failed to leave community");
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-hero bg-clip-text text-transparent">
            Professional Communities
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join communities of experts in your field. Share knowledge, discuss research, and collaborate on projects.
          </p>
        </div>

        {/* Communities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((community, index) => {
            const isJoined = joinedCommunities.has(community.id);
            return (
              <Card
                key={community.id}
                className="card-hover animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-4xl mb-4">{community.icon}</div>
                  <CardTitle className="text-xl">{community.name}</CardTitle>
                  <CardDescription>{community.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{community.member_count.toLocaleString()} members</span>
                    </div>
                  </div>
                  
                  {isJoined ? (
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => leaveCommunity(community.id)}
                      >
                        Leave Community
                      </Button>
                      <Button className="w-full btn-hero">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        View Posts
                      </Button>
                    </div>
                  ) : (
                    <Button
                      className="w-full btn-hero"
                      onClick={() => joinCommunity(community.id)}
                    >
                      Join Community
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trending Topics */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            Trending Topics
          </h2>
          <div className="flex flex-wrap gap-3">
            {["Neural Networks", "Clinical Trials", "Patent Law", "Quantum Computing", 
              "Gene Editing", "Sustainable Energy", "Blockchain", "Neuroscience"].map((topic) => (
              <Badge key={topic} variant="secondary" className="text-sm px-4 py-2 cursor-pointer hover:bg-secondary/80">
                #{topic}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Communities;
