// src/app/(auth)/login/page.tsx
import LoginPage from "@/components/auth/LoginPage";

export const metadata = {
  title: "Login | AgriAdmin",
  description: "Sign in to your AgriAdmin account",
};

export default function LoginRoute() {
  return <LoginPage />;
}

