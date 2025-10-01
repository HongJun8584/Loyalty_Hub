import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface RewardCardProps {
  title: string;
  details: string;
  isRedeemable: boolean;
  isRedeemed: boolean;
  issuedAt: string;
  redeemedAt?: string;
  onRedeem?: () => void;
  className?: string;
}

export default function RewardCard({
  title,
  details,
  isRedeemable,
  isRedeemed,
  issuedAt,
  redeemedAt,
  onRedeem,
  className
}: RewardCardProps) {
  const [isRedeeming, setIsRedeeming] = useState(false);

  const handleRedeem = async () => {
    setIsRedeeming(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Redeeming:', title);
    onRedeem?.();
    setIsRedeeming(false);
  };

  return (
    <Card className={cn("p-4", className)} data-testid="card-reward">
      <div className="flex gap-3">
        <div className={cn(
          "flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center",
          isRedeemed ? "bg-muted" : "bg-primary/10"
        )}>
          {isRedeemed ? (
            <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
          ) : (
            <Gift className="h-6 w-6 text-primary" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-semibold text-sm">{title}</h4>
            {isRedeemed ? (
              <Badge variant="secondary">Redeemed</Badge>
            ) : (
              <Badge className="bg-primary/10 text-primary border-0">Available</Badge>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">{details}</p>
          
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground">
              {isRedeemed && redeemedAt ? (
                `Redeemed ${redeemedAt}`
              ) : (
                `Issued ${issuedAt}`
              )}
            </div>
            
            {isRedeemable && !isRedeemed && (
              <Button 
                size="sm" 
                onClick={handleRedeem}
                disabled={isRedeeming}
                data-testid="button-redeem"
              >
                {isRedeeming ? "Redeeming..." : "Redeem"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
