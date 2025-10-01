import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CustomerHeaderProps {
  outletName: string;
  logoUrl?: string;
  isLive?: boolean;
  onMenuClick?: () => void;
}

export default function CustomerHeader({ 
  outletName, 
  logoUrl, 
  isLive = true,
  onMenuClick 
}: CustomerHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          {logoUrl && (
            <img 
              src={logoUrl} 
              alt={outletName} 
              className="h-8 w-8 rounded-md object-cover"
            />
          )}
          <div className="flex flex-col">
            <h1 className="text-base font-semibold leading-none">{outletName}</h1>
            {isLive && (
              <div className="flex items-center gap-1.5 mt-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            )}
          </div>
        </div>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={onMenuClick}
          data-testid="button-menu"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
