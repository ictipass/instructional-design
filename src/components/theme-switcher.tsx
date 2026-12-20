"use client";

import { Check, Contrast, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { THEME_OPTIONS } from "../config/site";
import { useMounted } from "../hooks/use-mounted";
import type { AppTheme } from "../types";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";

function ThemeIcon({ theme, className }: { theme: AppTheme; className?: string }) {
  switch (theme) {
    case "dark":
      return <Moon className={className} aria-hidden="true" />;
    case "gray":
      return <Contrast className={className} aria-hidden="true" />;
    case "light":
    default:
      return <Sun className={className} aria-hidden="true" />;
  }
}

const THEME_SWATCH: Record<AppTheme, string> = {
  light: "bg-white border-neutral-300",
  dark: "bg-[#0d1117] border-neutral-600",
  gray: "bg-[#cfd4dc] border-neutral-500",
};

/**
 * Accessible dropdown theme switcher supporting Light, Dark, and Gray themes.
 */
export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const activeTheme: AppTheme =
    mounted && (theme === "light" || theme === "dark" || theme === "gray")
      ? theme
      : "light";

  const activeOption =
    THEME_OPTIONS.find((option) => option.value === activeTheme) ??
    THEME_OPTIONS[0];

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={`Switch theme (current: ${activeOption.label})`}
              className="h-9 gap-2 rounded-lg border-border/80 bg-card/85 px-3 text-foreground shadow-xs hover:bg-muted"
            >
              <ThemeIcon theme={activeTheme} className="size-4 text-brand-text" />
              <span className="hidden text-xs font-medium sm:inline">
                {activeOption.label}
              </span>
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <p>Switch interface theme (Light, Dark, Gray)</p>
        </TooltipContent>
      </Tooltip>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Appearance Theme
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {THEME_OPTIONS.map((option) => {
          const isSelected = activeTheme === option.value;
          return (
            <DropdownMenuItem
              key={option.value}
              onClick={() => setTheme(option.value)}
              className="flex cursor-pointer items-center justify-between gap-3 py-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex size-6 items-center justify-center rounded-md border ${THEME_SWATCH[option.value]}`}
                >
                  <ThemeIcon
                    theme={option.value}
                    className={`size-3.5 ${
                      option.value === "dark" ? "text-white" : "text-neutral-800"
                    }`}
                  />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium leading-none">
                    {option.label}
                  </span>
                  <span className="mt-1 text-[11px] leading-none text-muted-foreground">
                    {option.description}
                  </span>
                </div>
              </div>
              {isSelected && (
                <Check
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
