import { ClerkProvider } from '@clerk/clerk-react';

import { VITE_CLERK_PUBLISHABLE_KEY } from '@app/config/appConfig';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  if (!VITE_CLERK_PUBLISHABLE_KEY) {
    throw new Error('Clerk publishable key is not defined');
  }

  return (
    <ClerkProvider publishableKey={VITE_CLERK_PUBLISHABLE_KEY}>
      {children}
    </ClerkProvider>
  );
}
