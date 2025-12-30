import { createBrowserRouter, RouterProvider } from 'react-router';
import { Dashboard } from '@dashboard/Pages/Dashborad';
import { ProtectedRoute } from './ProtectedRoute';
import { SignInButton } from '@clerk/clerk-react';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        path: '/',
        element: <Dashboard />,
      },
    ],
  },
  // redirect a / si se autentifica
  {
    path: '/login',
    element: <SignInButton forceRedirectUrl="/" />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
