import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Stethoscope, FlaskConical, Scale, Wrench, GraduationCap, Code, BarChart, Microscope, BookOpen } from "lucide-react";

const professions = [
  { value: "doctor", label: "Doctor", icon: Stethoscope, description: "Medical professional" },
  { value: "scientist", label: "Scientist", icon: FlaskConical, description: "Research scientist" },
  { value: "lawyer", label: "Lawyer", icon: Scale, description: "Legal professional" },
  { value: "engineer", label: "Engineer", icon: Wrench, description: "Engineering expert" },
  { value: "student", label: "Student", icon: GraduationCap, description: "Learning & studying" },
  { value: "developer", label: "Developer", icon: Code, description: "Software development" },
  { value: "analyst", label: "Analyst", icon: BarChart, description: "Data & analysis" },
  { value: "researcher", label: "Researcher", icon: Microscope, description: "Academic research" },
  { value: "professor", label: "Professor", icon: BookOpen, description: "Teaching & academia" },
];

const ProfileSetup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProfession, setSelectedProfession] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const checkProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", session.user.id)
        .single();

      if (profile?.is_profile_complete) {
        navigate("/dashboard");
      }
    };
    checkProfile();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProfession) {
      toast.error("Please select a profession");
      return;
    }

    setIsLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const skillsArray = skills.split(",").map(s => s.trim()).filter(Boolean);

      const { error } = await supabase
        .from("profiles")
        .update({
          profession: selectedProfession as any,
          specialization,
          bio,
          skills: skillsArray,
          is_profile_complete: true,
        })
        .eq("user_id", session.user.id);

      if (error) throw error;

      toast.success("Profile created successfully!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Failed to create profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-strong animate-fade-up">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl mb-2">Complete Your Profile</CardTitle>
          <CardDescription className="text-base">
            Help us personalize your experience by telling us about yourself
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Profession Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-semibold">Select Your Profession</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {professions.map((prof) => {
                  const Icon = prof.icon;
                  return (
                    <button
                      key={prof.value}
                      type="button"
                      onClick={() => setSelectedProfession(prof.value)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                        selectedProfession === prof.value
                          ? "border-primary bg-primary/5 shadow-medium"
                          : "border-border hover:border-primary/50 hover:shadow-soft"
                      }`}
                    >
                      <Icon className={`w-8 h-8 mb-2 ${selectedProfession === prof.value ? "text-primary" : "text-muted-foreground"}`} />
                      <h3 className="font-semibold mb-1">{prof.label}</h3>
                      <p className="text-sm text-muted-foreground">{prof.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization (Optional)</Label>
                <Input
                  id="specialization"
                  placeholder="e.g., Cardiology, Machine Learning, Corporate Law"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">About You (Optional)</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about your background, interests, and what you're working on..."
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skills">Skills (Optional)</Label>
                <Input
                  id="skills"
                  placeholder="Separate with commas: Python, Research, Statistics"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
                <p className="text-sm text-muted-foreground">
                  Add skills relevant to your profession
                </p>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full btn-hero" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Complete Profile & Get Started
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSetup;
