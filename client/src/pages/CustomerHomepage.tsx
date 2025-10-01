import { useState } from "react";
import CustomerHeader from "@/components/CustomerHeader";
import StampGrid from "@/components/StampGrid";
import PointsRing from "@/components/PointsRing";
import TaskCard from "@/components/TaskCard";
import RewardCard from "@/components/RewardCard";
import RewardModal from "@/components/RewardModal";
import HeroCarousel from "@/components/HeroCarousel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function CustomerHomepage() {
  const [showRewardModal, setShowRewardModal] = useState(false);
  
  const heroSlides = [
    {
      id: "1",
      type: "image" as const,
      url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop",
      title: "Summer Special",
      description: "Enjoy 20% off on all drinks!"
    },
    {
      id: "2",
      type: "image" as const,
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=800&fit=crop",
      title: "New Menu Items",
      description: "Try our freshly baked pastries"
    }
  ];

  const tasks = [
    {
      id: "1",
      title: "Share on social media",
      description: "Share our latest promotion on your favorite social platform",
      rewardType: "points" as const,
      rewardAmount: 50,
      actionType: "share" as const,
      frequency: "daily" as const
    },
    {
      id: "2",
      title: "Watch our video",
      description: "Learn about our new product line",
      rewardType: "stamps" as const,
      rewardAmount: 1,
      actionType: "watch" as const,
      frequency: "once" as const
    },
    {
      id: "3",
      title: "View today's special",
      description: "Check out our daily special offer",
      rewardType: "points" as const,
      rewardAmount: 25,
      actionType: "view" as const,
      frequency: "daily" as const
    }
  ];

  const rewards = [
    {
      id: "1",
      title: "Free Coffee",
      details: "Enjoy a complimentary coffee of your choice!",
      isRedeemable: true,
      isRedeemed: false,
      issuedAt: "2 days ago"
    },
    {
      id: "2",
      title: "10% Off Next Purchase",
      details: "Get 10% discount on your next order",
      isRedeemable: false,
      isRedeemed: true,
      issuedAt: "1 week ago",
      redeemedAt: "5 days ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <CustomerHeader
        outletName="Coffee House"
        logoUrl="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop"
        isLive={true}
        onMenuClick={() => console.log('Menu clicked')}
      />

      <main className="pt-20 px-4 max-w-7xl mx-auto">
        <div className="space-y-8">
          <HeroCarousel slides={heroSlides} className="mt-6" />

          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">
                🎉 New event: Happy Hour every day from 3-5 PM!
              </p>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            <StampGrid totalStamps={10} currentStamps={6} />
            <div className="flex items-center justify-center">
              <PointsRing currentPoints={350} maxPoints={500} />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Daily Tasks</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowRewardModal(true)}
              >
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  title={task.title}
                  description={task.description}
                  rewardType={task.rewardType}
                  rewardAmount={task.rewardAmount}
                  actionType={task.actionType}
                  frequency={task.frequency}
                  onComplete={() => console.log('Task completed:', task.id)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Your Rewards</h3>
            <div className="space-y-3">
              {rewards.map((reward) => (
                <RewardCard
                  key={reward.id}
                  title={reward.title}
                  details={reward.details}
                  isRedeemable={reward.isRedeemable}
                  isRedeemed={reward.isRedeemed}
                  issuedAt={reward.issuedAt}
                  redeemedAt={reward.redeemedAt}
                  onRedeem={() => console.log('Redeem:', reward.id)}
                />
              ))}
            </div>
          </div>

          <footer className="text-center py-8 border-t mt-12">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Contact</a>
                <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                <a href="#" className="hover:text-foreground transition-colors">Preferences</a>
              </div>
              <p className="text-xs text-muted-foreground">
                © 2025 Coffee House. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </main>

      <RewardModal
        open={showRewardModal}
        onOpenChange={setShowRewardModal}
        rewardTitle="Free Coffee"
        rewardDetails="Enjoy a complimentary coffee of your choice!"
        customerToken="ABC123"
        onRedeem={() => console.log('Redeemed')}
        onSaveLater={() => console.log('Saved for later')}
      />
    </div>
  );
}
