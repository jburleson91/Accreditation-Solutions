import { AuthForm } from '@/components/AuthForm';

export default function SignupPage() {
  return (
    <main className="mx-auto mt-20 max-w-md p-4">
      <AuthForm mode="signup" />
    </main>
  );
}
