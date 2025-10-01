import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Stamp, Gift, Plus } from "lucide-react";

interface QuickActionPanelProps {
  onAction?: (action: { type: string; token: string; amount?: number; details?: string }) => void;
}

export default function QuickActionPanel({ onAction }: QuickActionPanelProps) {
  const [token, setToken] = useState("");
  const [actionType, setActionType] = useState("");
  const [amount, setAmount] = useState("");
  const [details, setDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Quick action:', { type: actionType, token, amount, details });
    
    onAction?.({
      type: actionType,
      token,
      amount: amount ? parseInt(amount) : undefined,
      details: details || undefined
    });
    
    setIsLoading(false);
    setToken("");
    setAmount("");
    setDetails("");
  };

  return (
    <Card className="p-6" data-testid="panel-quick-action">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="customer-token">Customer Token</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="customer-token"
              placeholder="Enter token (e.g., ABC123)"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="pl-9"
              data-testid="input-token"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="action-type">Action</Label>
          <Select value={actionType} onValueChange={setActionType} required>
            <SelectTrigger id="action-type" data-testid="select-action">
              <SelectValue placeholder="Select action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="addStamp">
                <div className="flex items-center gap-2">
                  <Stamp className="h-4 w-4" />
                  <span>Add Stamp</span>
                </div>
              </SelectItem>
              <SelectItem value="addPoints">
                <div className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Points</span>
                </div>
              </SelectItem>
              <SelectItem value="issueReward">
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4" />
                  <span>Issue Instant Reward</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(actionType === "addStamp" || actionType === "addPoints") && (
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder={actionType === "addStamp" ? "Number of stamps" : "Number of points"}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              data-testid="input-amount"
              required
            />
          </div>
        )}

        {actionType === "issueReward" && (
          <div className="space-y-2">
            <Label htmlFor="details">Reward Details</Label>
            <Input
              id="details"
              placeholder="e.g., Free coffee"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              data-testid="input-details"
              required
            />
          </div>
        )}

        <Button 
          type="submit" 
          className="w-full"
          disabled={!actionType || isLoading}
          data-testid="button-submit-action"
        >
          {isLoading ? "Processing..." : "Execute Action"}
        </Button>
      </form>
    </Card>
  );
}
