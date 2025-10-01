import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import CustomerHomepage from "@/pages/CustomerHomepage";
import AdminDashboard from "@/pages/AdminDashboard";
import SignupPage from "@/pages/SignupPage";
import { Button } from "@/components/ui/button";
import { Coffee, LayoutDashboard, UserPlus } from "lucide-react";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-block p-4 bg-primary/10 rounded-2xl mb-4">
            <Coffee className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Loyalty Rewards
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Turn your paper stamp cards into a gamified loyalty experience. Earn stamps, complete tasks, and redeem rewards instantly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/signup">
            <Button size="lg" className="min-w-[200px]" data-testid="button-get-started">
              <UserPlus className="h-5 w-5 mr-2" />
              Get Started
            </Button>
          </Link>
          <Link href="/customer">
            <Button size="lg" variant="outline" className="min-w-[200px]" data-testid="button-customer">
              <Coffee className="h-5 w-5 mr-2" />
              Customer View
            </Button>
          </Link>
          <Link href="/admin">
            <Button size="lg" variant="outline" className="min-w-[200px]" data-testid="button-admin">
              <LayoutDashboard className="h-5 w-5 mr-2" />
              Admin Console
            </Button>
          </Link>
        </div>

        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 bg-card rounded-xl border">
            <h3 className="font-semibold mb-2">📱 Mobile-First</h3>
            <p className="text-sm text-muted-foreground">
              Optimized for mobile with smooth animations and real-time updates
            </p>
          </div>
          <div className="p-6 bg-card rounded-xl border">
            <h3 className="font-semibold mb-2">🎮 Gamified</h3>
            <p className="text-sm text-muted-foreground">
              Engaging stamp grids, progress rings, and daily task challenges
            </p>
          </div>
          <div className="p-6 bg-card rounded-xl border">
            <h3 className="font-semibold mb-2">⚡ Real-Time</h3>
            <p className="text-sm text-muted-foreground">
              Admin changes reflect instantly on customer screens
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/signup" component={SignupPage} />
      <Route path="/customer" component={CustomerHomepage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
