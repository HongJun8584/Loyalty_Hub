import { Switch, Route, Redirect } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { initializeFirestore } from "@/lib/initializeFirestore";
import NotFound from "@/pages/not-found";
import CustomerHomepage from "@/pages/CustomerHomepage";
import AdminDashboard from "@/pages/AdminDashboard";
import SignupPage from "@/pages/SignupPage";
import { Loader2 } from "lucide-react";

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

function AppInitializer({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    initializeFirestore().then(() => setInitialized(true));
  }, []);

  if (!initialized) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}

function ProtectedRoute({ component: Component, ...rest }: any) {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user || !profile?.joined) {
    return <Redirect to="/" />;
  }

  return <Component {...rest} />;
}

function Router() {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user || !profile?.joined) {
    return (
      <Switch>
        <Route path="/" component={SignupPage} />
        <Route path="/admin" component={AdminDashboard} />
        <Route><Redirect to="/" /></Route>
      </Switch>
    );
  }

  return (
    <Switch>
      <Route path="/" component={CustomerHomepage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInitializer>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </AppInitializer>
    </QueryClientProvider>
  );
}

export default App;
