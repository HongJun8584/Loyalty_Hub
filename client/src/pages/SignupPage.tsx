import SignupForm from "@/components/SignupForm";
import { useAuth } from "@/contexts/AuthContext";
import { Coffee } from "lucide-react";

export default function SignupPage() {
  const { signUp } = useAuth();

  const handleSignup = async (data: { fullName: string; phoneE164: string }) => {
    await signUp(data.fullName, data.phoneE164);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-block p-4 bg-primary/10 rounded-2xl">
            <Coffee className="h-12 w-12 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Welcome to Loyalty Rewards</h1>
            <p className="text-muted-foreground mt-2">
              Start earning stamps and rewards today
            </p>
          </div>
        </div>
        <SignupForm onSubmit={handleSignup} />
      </div>
    </div>
  );
}
