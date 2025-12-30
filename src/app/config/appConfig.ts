//route the .env /.env
const VITE_CLERK_PUBLISHABLE_KEY = import.meta.env
  .VITE_CLERK_PUBLISHABLE_KEY as string;

export { VITE_CLERK_PUBLISHABLE_KEY };
