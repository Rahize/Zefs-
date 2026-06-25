"use client";

import { useEffect } from "react";
import { useAppStore } from "@/stores/app-store";
import { LoginForm } from "@/components/auth/login-form";
import { MainApp } from "@/components/layout/main-app";

export function AppShell() {
  const { isAuthenticated, theme } = useAppStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return <MainApp />;
}
