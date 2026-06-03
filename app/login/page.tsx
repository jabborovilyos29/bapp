import { Suspense } from "react";
import { Spinner } from "@heroui/react";
import { LoginForm } from "@/components/auth-forms";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
