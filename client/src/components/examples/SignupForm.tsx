import SignupForm from '../SignupForm';

export default function SignupFormExample() {
  return (
    <div className="p-6 min-h-screen flex items-center justify-center bg-muted/30">
      <SignupForm onSubmit={(data) => console.log('Signup data:', data)} />
    </div>
  );
}
