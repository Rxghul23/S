import { Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const AppHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 gap-4">

        {/* --- Sidebar Toggle Button --- */}
        <SidebarTrigger />

        {/* --- Luxury S Logo --- */}
        <img
          src="/logo.svg"
          alt="S Logo"
          className="h-7 w-7 ml-2 select-none pointer-events-none"
        />

        <div className="flex-1" />

        {/* --- Notifications --- */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-4">
              <h3 className="font-semibold mb-2">Notifications</h3>
              <p className="text-sm text-muted-foreground">No new notifications</p>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* --- Settings --- */}
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>

      </div>
    </header>
  );
};

export default AppHeader;
