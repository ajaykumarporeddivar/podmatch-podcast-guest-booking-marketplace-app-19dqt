import { useApp } from '@/hooks/useApp';

export function SlotCreationPage() {
  const { user } = useApp();

  return (
    <div>
      <h1>Slot Creation</h1>
      <p>Logged in as {user.name}</p>
    </div>
  );
}