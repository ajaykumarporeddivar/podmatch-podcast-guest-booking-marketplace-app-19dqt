import { useApp } from '@/hooks/useApp';

export function RequestResponsePage() {
  const { user } = useApp();

  return (
    <div>
      <h1>Request Response</h1>
      <p>Logged in as {user.name}</p>
    </div>
  );
}