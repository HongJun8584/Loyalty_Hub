import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Gift, Sparkles } from "lucide-react";
import { useState } from "react";

interface RewardModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rewardTitle: string;
  rewardDetails: string;
  customerToken: string;
  onRedeem?: () => void;
  onSaveLater?: () => void;
}

export default function RewardModal({
  open,
  onOpenChange,
  rewardTitle,
  rewardDetails,
  customerToken,
  onRedeem,
  onSaveLater
}: RewardModalProps) {
  const [isRedeeming, setIsRedeeming] = useState(false);

  const handleRedeem = async () => {
    setIsRedeeming(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Redeeming reward:', rewardTitle);
    onRedeem?.();
    setIsRedeeming(false);
    onOpenChange(false);
  };

  const handleSaveLater = () => {
    console.log('Saving reward for later');
    onSaveLater?.();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="modal-reward">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ 
                      y: [-20, -40, -60],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ 
                      duration: 1,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                  >
                    <Sparkles className="h-4 w-4 text-primary" />
                  </motion.div>
                ))}
              </div>

              <DialogHeader className="text-center space-y-3">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
                >
                  <Gift className="h-8 w-8 text-primary" />
                </motion.div>
                
                <DialogTitle className="text-2xl">
                  🎉 YOU'VE GOT A REWARD!
                </DialogTitle>
                
                <DialogDescription className="text-base">
                  <div className="space-y-3">
                    <div className="font-semibold text-foreground text-lg">
                      {rewardTitle}
                    </div>
                    <div>{rewardDetails}</div>
                    <div className="pt-2 border-t">
                      <span className="text-xs text-muted-foreground">Your Token:</span>
                      <div className="text-2xl font-bold text-foreground mt-1 tracking-wider">
                        {customerToken}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Show this to staff for validation
                      </span>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col sm:flex-row gap-2 mt-6">
                <Button
                  className="flex-1"
                  onClick={handleRedeem}
                  disabled={isRedeeming}
                  data-testid="button-redeem-now"
                >
                  {isRedeeming ? "Redeeming..." : "Redeem Now"}
                </Button>
                <Button
                  className="flex-1"
                  variant="outline"
                  onClick={handleSaveLater}
                  data-testid="button-save-later"
                >
                  Save for Later
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
