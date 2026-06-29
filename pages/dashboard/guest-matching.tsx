import { useApp } from '@/hooks/useApp';

export function GuestMatchingPage() {
  const { user } = useApp();

  return (
    <div>
      <h1>Guest Matching</h1>
      <p>Logged in as {user.name}</p>
    </div>
  );
}