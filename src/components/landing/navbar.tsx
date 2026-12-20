"use client";

import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "../../config/site";
import { useScrolled } from "../../hooks/use-scrolled";
import { cn } from "../../lib/utils";
import { BrandLogo } from "../brand-logo";
import { ThemeSwitcher } from "../theme-switcher";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { Separator } from "../ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

/**
 * Sticky responsive navigation bar for the ITF Instructional Design System landing page.
 */
export function Navbar() {
  const scrolled = useScrolled(12);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-200",
        scrolled
          ? "border-border/90 bg-background/90 shadow-sm backdrop-blur-md"
          : "border-border/50 bg-background/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Official ITF Logo & IDS Title */}
        <Link
          href="/#top"
          aria-label="Go to Instructional Design System home top"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <BrandLogo size="md" showSubtitle={true} />
        </Link>

        {/* Middle: Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex" aria-label="Primary Navigation">
          <NavigationMenuList className="gap-1">
            {siteConfig.navLinks.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    className="inline-flex h-9 items-center justify-center rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none"
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: Theme Switcher & Get Started */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSwitcher />

          <Button
            asChild
            size="sm"
            className="hidden h-9 rounded-lg bg-primary px-4 font-semibold text-primary-foreground shadow-xs transition-all hover:bg-[var(--itf-crimson-hover)] sm:inline-flex"
          >
            <Link href={siteConfig.routes.getStarted}>
              <span>Get Started</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>

          {/* Mobile Menu Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="size-9 rounded-lg border-border/80 bg-card/85 lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[300px] flex-col sm:w-[340px]">
              <SheetHeader className="text-left">
                <SheetTitle className="sr-only">
                  {siteConfig.fullTitle} Navigation
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate to sections of the ITF Instructional Design System landing page.
                </SheetDescription>
                <BrandLogo size="sm" showSubtitle={true} />
              </SheetHeader>

              <Separator className="my-4" />

              <nav aria-label="Mobile Navigation" className="flex flex-1 flex-col gap-1.5">
                {siteConfig.navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="size-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-4">
                <Separator className="mb-4" />
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-[var(--itf-crimson-hover)]"
                >
                  <Link
                    href={siteConfig.routes.getStarted}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
