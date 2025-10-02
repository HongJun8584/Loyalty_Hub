import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Gift, Eye, MousePointer, Video, Share2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ActionType, Frequency, RewardType } from "@shared/types";

interface TaskCardProps {
  title: string;
  description: string;
  rewardType: RewardType;
  rewardAmount: number;
  actionType: ActionType;
  frequency: Frequency;
  onComplete?: () => void;
  className?: string;
}

const actionIcons: Record<ActionType, any> = {
  view: Eye,
  click: MousePointer,
  watch: Video,
  share: Share2,
  open: ExternalLink,
};

export default function TaskCard({
  title,
  description,
  rewardType,
  rewardAmount,
  actionType,
  frequency,
  onComplete,
  className
}: TaskCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const Icon = actionIcons[actionType];

  const handleComplete = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Task completed:', title);
    onComplete?.();
    setIsLoading(false);
  };

  return (
    <Card className={cn("p-4 hover-elevate active-elevate-2", className)} data-testid={`task-card-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-semibold text-sm leading-tight">{title}</h4>
            <Badge variant="secondary" className="flex-shrink-0 text-xs">
              {frequency}
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {description}
          </p>
          
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-sm font-medium text-primary">
              <Gift className="h-4 w-4" />
              <span>+{rewardAmount} {rewardType}</span>
            </div>
            
            <Button 
              size="sm" 
              onClick={handleComplete}
              disabled={isLoading}
              data-testid="button-complete-task"
            >
              {isLoading ? "Completing..." : "Complete"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
