import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRealtimeDoc } from "@/hooks/useRealtimeDoc";
import { useRealtimeCollection } from "@/hooks/useRealtimeCollection";
import { collection, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import CustomerHeader from "@/components/CustomerHeader";
import StampGrid from "@/components/StampGrid";
import PointsRing from "@/components/PointsRing";
import TaskCard from "@/components/TaskCard";
import RewardCard from "@/components/RewardCard";
import RewardModal from "@/components/RewardModal";
import HeroCarousel from "@/components/HeroCarousel";
import { Card } from "@/components/ui/card";
import { Bell, Loader2, AlertCircle } from "lucide-react";
import type { Outlet, CustomerLoyalty, Task, Reward, Content } from "@shared/types";

export default function CustomerHomepage() {
  const { user } = useAuth();
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);

  const { data: outlet, loading: outletLoading, error: outletError } = useRealtimeDoc<Outlet>("outlets/default");
  const { data: loyalty, loading: loyaltyLoading, error: loyaltyError } = useRealtimeDoc<CustomerLoyalty>(
    user ? `customer_loyalty/${user.id}` : null
  );
  const { data: content } = useRealtimeDoc<Content>("content/default");

  const tasksQuery = useMemo(() => 
    user ? query(collection(db, "tasks"), where("outletId", "==", "default")) : null,
    [user]
  );
  
  const rewardsQuery = useMemo(() => 
    user ? query(collection(db, "rewards"), where("userId", "==", user.id)) : null,
    [user]
  );

  const { data: tasks, loading: tasksLoading, error: tasksError } = useRealtimeCollection<Task>(tasksQuery);
  const { data: rewards, loading: rewardsLoading, error: rewardsError } = useRealtimeCollection<Reward>(rewardsQuery);

  const handleTaskComplete = async (taskId: string) => {
    console.log("Task complete:", taskId);
  };

  const handleRedeemReward = async (rewardId: string) => {
    console.log("Redeem reward:", rewardId);
  };

  const handleShowReward = (reward: Reward) => {
    setSelectedReward(reward);
    setShowRewardModal(true);
  };

  const isLoading = outletLoading || loyaltyLoading || tasksLoading || rewardsLoading;
  const hasError = outletError || loyaltyError || tasksError || rewardsError;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading your rewards...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-6 max-w-md text-center space-y-4">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
          <div>
            <h3 className="font-semibold mb-2">Error Loading Data</h3>
            <p className="text-sm text-muted-foreground">
              {(hasError as Error)?.message || "An unexpected error occurred"}
            </p>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="text-primary hover:underline text-sm"
          >
            Retry
          </button>
        </Card>
      </div>
    );
  }

  if (!outlet || !loyalty) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-6 max-w-md text-center">
          <h3 className="font-semibold mb-2">No Data Available</h3>
          <p className="text-sm text-muted-foreground">
            Please contact support if this issue persists.
          </p>
        </Card>
      </div>
    );
  }

  const totalStamps = outlet.loyaltySettings?.stampsRequired || 10;
  const currentStamps = Object.values(loyalty.stamps).reduce((sum, val) => sum + val, 0);
  const currentPoints = loyalty.points || 0;
  const maxPoints = totalStamps * 50;

  const heroSlides = content?.videos?.map(video => ({
    id: video.id,
    type: "video" as const,
    url: video.videoUrl,
    title: video.title,
    description: ""
  })) || [];

  const formatRelativeTime = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return "just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <CustomerHeader
        outletName={outlet.name}
        logoUrl={outlet.logoUrl}
        isLive={true}
        onMenuClick={() => console.log("Menu clicked")}
      />

      <main className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="space-y-8">
          {heroSlides.length > 0 && (
            <HeroCarousel slides={heroSlides} className="mt-6" />
          )}

          {content?.news && content.news.length > 0 && (
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <p className="text-sm font-medium">{content.news[0].title}</p>
              </div>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            <StampGrid totalStamps={totalStamps} currentStamps={currentStamps} />
            <div className="flex items-center justify-center">
              <PointsRing currentPoints={currentPoints} maxPoints={maxPoints} />
            </div>
          </div>

          {tasks.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Daily Tasks</h3>
              </div>
              <div className="space-y-3">
                {tasks.slice(0, 5).map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    description={task.description}
                    rewardType={task.reward.type}
                    rewardAmount={task.reward.amount}
                    actionType={task.actionType}
                    frequency={task.frequency}
                    onComplete={() => handleTaskComplete(task.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {rewards.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Your Rewards</h3>
              <div className="space-y-3">
                {rewards.map((reward) => (
                  <RewardCard
                    key={reward.id}
                    title={reward.title}
                    details={reward.details}
                    isRedeemable={reward.redeemable}
                    isRedeemed={!!reward.redeemedAt}
                    issuedAt={formatRelativeTime(reward.issuedAt)}
                    redeemedAt={reward.redeemedAt ? formatRelativeTime(reward.redeemedAt) : undefined}
                    onRedeem={() => handleShowReward(reward)}
                  />
                ))}
              </div>
            </div>
          )}

          {tasks.length === 0 && rewards.length === 0 && (
            <Card className="p-8 text-center">
              <h3 className="font-semibold mb-2">Getting Started</h3>
              <p className="text-sm text-muted-foreground">
                Complete tasks and earn rewards. Check back soon!
              </p>
            </Card>
          )}

          <footer className="text-center py-8 border-t mt-12">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <button className="hover:text-foreground transition-colors">Contact</button>
                <button className="hover:text-foreground transition-colors">Privacy</button>
                <button className="hover:text-foreground transition-colors">Preferences</button>
              </div>
              <p className="text-xs text-muted-foreground">
                © 2025 {outlet.name}. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </main>

      {selectedReward && (
        <RewardModal
          open={showRewardModal}
          onOpenChange={setShowRewardModal}
          rewardTitle={selectedReward.title}
          rewardDetails={selectedReward.details}
          customerToken={user?.token || ""}
          onRedeem={() => handleRedeemReward(selectedReward.id)}
          onSaveLater={() => setShowRewardModal(false)}
        />
      )}
    </div>
  );
}
