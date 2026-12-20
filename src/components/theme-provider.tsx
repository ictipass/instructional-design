"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { TooltipProvider } from "./ui/tooltip";

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Application-wide theme and tooltip provider supporting Light, Dark, and Gray
 * themes persisted via localStorage without FOUC.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      themes={["light", "dark", "gray"]}
      enableSystem={false}
      storageKey="itf-ids-theme"
    >
      <TooltipProvider delayDuration={180}>{children}</TooltipProvider>
    </NextThemesProvider>
  );
}
