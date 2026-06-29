import { useState } from 'react';

export function useApp() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
  });

  return { user };
}