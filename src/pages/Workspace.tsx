import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FolderPlus, Folder, FileText, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/components/layout/AppLayout";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Workspace = () => {
  const [folders, setFolders] = useState<any[]>([]);
  const [savedItems, setSavedItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderDesc, setNewFolderDesc] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/auth");
        return;
      }
      fetchWorkspace();
    };
    checkAuth();
  }, [navigate]);

  const fetchWorkspace = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const [foldersRes, itemsRes] = await Promise.all([
        supabase.from("folders").select("*").eq("user_id", session.user.id).order("created_at", { ascending: false }),
        supabase.from("saved_items").select("*").eq("user_id", session.user.id).order("created_at", { ascending: false }),
      ]);

      if (foldersRes.data) setFolders(foldersRes.data);
      if (itemsRes.data) setSavedItems(itemsRes.data);
    } catch (error: any) {
      toast.error("Failed to load workspace");
    } finally {
      setIsLoading(false);
    }
  };

  const createFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { error } = await supabase.from("folders").insert({
        user_id: session.user.id,
        name: newFolderName,
        description: newFolderDesc,
      });

      if (error) throw error;

      toast.success("Folder created!");
      setNewFolderName("");
      setNewFolderDesc("");
      setIsDialogOpen(false);
      fetchWorkspace();
    } catch (error: any) {
      toast.error("Failed to create folder");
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Workspace</h1>
            <p className="text-muted-foreground">Organize your research and saved items</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="btn-hero">
                <FolderPlus className="mr-2 h-5 w-5" />
                New Folder
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Folder</DialogTitle>
                <DialogDescription>
                  Organize your saved items into folders for easy access
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={createFolder} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="folder-name">Folder Name</Label>
                  <Input
                    id="folder-name"
                    placeholder="e.g., Machine Learning Papers"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="folder-desc">Description (Optional)</Label>
                  <Textarea
                    id="folder-desc"
                    placeholder="What will you save in this folder?"
                    value={newFolderDesc}
                    onChange={(e) => setNewFolderDesc(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full btn-hero">
                  Create Folder
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input
            placeholder="Search your saved items..."
            className="pl-10"
          />
        </div>

        {/* Folders */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Folders</h2>
          {folders.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FolderPlus className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No folders yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first folder to start organizing your research
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {folders.map((folder) => (
                <Card key={folder.id} className="card-hover cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Folder className="h-8 w-8 text-primary mb-2" />
                      <Badge variant="secondary">{savedItems.filter(i => i.folder_id === folder.id).length}</Badge>
                    </div>
                    <CardTitle>{folder.name}</CardTitle>
                    {folder.description && (
                      <CardDescription>{folder.description}</CardDescription>
                    )}
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recent Items */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recent Items</h2>
          {savedItems.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No saved items yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start searching and save interesting papers and articles
                </p>
                <Button onClick={() => navigate("/dashboard")} className="btn-hero">
                  <Search className="mr-2 h-4 w-4" />
                  Start Searching
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {savedItems.slice(0, 5).map((item) => (
                <Card key={item.id} className="card-hover">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">{item.source_type}</Badge>
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    {item.abstract && (
                      <CardDescription className="line-clamp-2">{item.abstract}</CardDescription>
                    )}
                  </CardHeader>
                  {item.tags && item.tags.length > 0 && (
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag: string) => (
                          <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Workspace;
