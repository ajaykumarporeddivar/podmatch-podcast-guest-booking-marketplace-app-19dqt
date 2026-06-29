import { useApp } from '@/hooks/useApp';

export function SettingsPage() {
  const { user } = useApp();

  return (
    <div>
      <h1>Settings</h1>
      <p>Logged in as {user.name}</p>
    </div>
  );
}