import SignupForm from "@/components/SignupForm";
import { useLocation } from "wouter";

export default function SignupPage() {
  const [, setLocation] = useLocation();

  const handleSignup = (data: { fullName: string; phoneE164: string }) => {
    console.log('Signup completed:', data);
    setLocation('/customer');
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full">
        <SignupForm onSubmit={handleSignup} />
      </div>
    </div>
  );
}
