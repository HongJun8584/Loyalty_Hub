import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StampGridProps {
  totalStamps: number;
  currentStamps: number;
  className?: string;
}

export default function StampGrid({ totalStamps, currentStamps, className }: StampGridProps) {
  const stamps = Array.from({ length: totalStamps }, (_, i) => i < currentStamps);
  const cols = totalStamps <= 6 ? 3 : totalStamps <= 12 ? 4 : 5;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Your Progress</h3>
        <span className="text-sm text-muted-foreground">
          {currentStamps}/{totalStamps} stamps
        </span>
      </div>
      
      <div 
        className="grid gap-3"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {stamps.map((filled, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={filled ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
              "aspect-square rounded-2xl border-2 flex items-center justify-center transition-colors",
              filled 
                ? "border-primary bg-primary/10" 
                : "border-border bg-card"
            )}
            data-testid={`stamp-${index}`}
          >
            {filled && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              >
                <Check className="h-6 w-6 text-primary" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
