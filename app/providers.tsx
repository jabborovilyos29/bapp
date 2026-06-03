"use client";

import { Toast } from "@heroui/react";
import { AuthProvider } from "@/lib/auth-context";
import { CartProvider } from "@/lib/cart-context";
import { SplashController } from "@/lib/splash-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <SplashController>
          {children}
          <Toast.Provider placement="bottom end" />
        </SplashController>
      </CartProvider>
    </AuthProvider>
  );
}
