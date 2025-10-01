import KPICard from "@/components/KPICard";
import QuickActionPanel from "@/components/QuickActionPanel";
import TemplateSelector from "@/components/TemplateSelector";
import { useState } from "react";
import { Users, Gift, Stamp, TrendingUp, LayoutDashboard, Settings, Award } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function AdminDashboard() {
  const [selectedTemplate, setSelectedTemplate] = useState("classic");
  const [outletName, setOutletName] = useState("Coffee House");
  const [tasksEnabled, setTasksEnabled] = useState(true);
  const [newsEnabled, setNewsEnabled] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Admin Console</h1>
                <p className="text-sm text-muted-foreground">Manage your loyalty program</p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="dashboard" data-testid="tab-dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="designer" data-testid="tab-designer">
              <Settings className="h-4 w-4 mr-2" />
              Designer
            </TabsTrigger>
            <TabsTrigger value="rewards" data-testid="tab-rewards">
              <Award className="h-4 w-4 mr-2" />
              Rewards
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <KPICard
                title="Total Members"
                value="1,234"
                icon={Users}
                trend={{ value: 12, isPositive: true }}
              />
              <KPICard
                title="Rewards Issued"
                value="456"
                icon={Gift}
                trend={{ value: 8, isPositive: true }}
              />
              <KPICard
                title="Stamps Issued"
                value="3,890"
                icon={Stamp}
                trend={{ value: 15, isPositive: true }}
              />
              <KPICard
                title="Redemption Rate"
                value="78%"
                icon={TrendingUp}
                trend={{ value: 5, isPositive: true }}
              />
            </div>

            <QuickActionPanel 
              onAction={(action) => console.log('Action:', action)}
            />
          </TabsContent>

          <TabsContent value="designer" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Choose Template</h3>
              <TemplateSelector 
                selectedId={selectedTemplate} 
                onSelect={setSelectedTemplate} 
              />
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Settings</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="outlet-name">Outlet Name</Label>
                    <Input
                      id="outlet-name"
                      value={outletName}
                      onChange={(e) => setOutletName(e.target.value)}
                      data-testid="input-outlet-name"
                    />
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">Features</h4>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="tasks-toggle" className="cursor-pointer">
                        Tasks
                      </Label>
                      <Switch
                        id="tasks-toggle"
                        checked={tasksEnabled}
                        onCheckedChange={setTasksEnabled}
                        data-testid="switch-tasks"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="news-toggle" className="cursor-pointer">
                        News
                      </Label>
                      <Switch
                        id="news-toggle"
                        checked={newsEnabled}
                        onCheckedChange={setNewsEnabled}
                        data-testid="switch-news"
                      />
                    </div>
                  </div>

                  <Button className="w-full" data-testid="button-publish">
                    Publish Changes
                  </Button>
                </div>
              </Card>

              <Card className="p-6 bg-muted/30">
                <h3 className="text-lg font-semibold mb-4">Live Preview</h3>
                <div className="aspect-[9/16] bg-background rounded-lg border-2 border-border flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <p className="text-sm">Template: {selectedTemplate}</p>
                    <p className="text-sm mt-2">{outletName}</p>
                    <p className="text-xs mt-4">
                      {tasksEnabled && "Tasks enabled"}
                      {newsEnabled && " • News enabled"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">All Rewards</h3>
                <Button data-testid="button-issue-reward">
                  <Gift className="h-4 w-4 mr-2" />
                  Issue Reward
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Free Coffee</p>
                    <p className="text-sm text-muted-foreground">Issued to ABC123 • 2 days ago</p>
                  </div>
                  <div className="text-sm text-primary font-medium">Active</div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">10% Off</p>
                    <p className="text-sm text-muted-foreground">Issued to XYZ789 • 1 week ago</p>
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">Redeemed</div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
