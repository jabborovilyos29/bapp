import { Suspense } from "react";
import { Spinner } from "@heroui/react";
import { RegisterForm } from "@/components/auth-forms";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
