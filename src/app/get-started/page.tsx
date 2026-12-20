import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "../../components/brand-logo";
import { ThemeSwitcher } from "../../components/theme-switcher";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Separator } from "../../components/ui/separator";
import { siteConfig } from "../../config/site";

export const metadata: Metadata = {
  title: "Portal Access — Coming in Part 2",
  description:
    "Future authentication entry point for the ITF Instructional Design System (IDS), scheduled for Phase One — Part 2.",
};

/**
 * Clearly marked placeholder destination for the future authentication entry point
 * (Super Admin registration and portal login will be connected in Phase One — Part 2).
 */
export default function GetStartedPlaceholderPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border/70 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Return to Instructional Design System landing page"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <BrandLogo size="md" showSubtitle={true} />
          </Link>

          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <Button asChild variant="outline" size="sm" className="h-9 rounded-lg">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Back to Home</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center bg-surface-alt px-4 py-16 sm:px-6">
        <Card className="w-full max-w-xl overflow-hidden border-border/90 bg-card shadow-lg">
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[var(--itf-crimson)] via-[var(--itf-crimson-deep)] to-[var(--itf-gold)]"
          />

          <CardHeader className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-text"
              >
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>Phase One • Part 2 Entry Point</span>
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                Placeholder Route
              </Badge>
            </div>

            <div className="flex items-start gap-3.5 pt-1">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-text">
                <LockKeyhole className="size-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                  IDS Portal Authentication Scheduled for Part 2
                </CardTitle>
                <CardDescription className="mt-1.5 text-sm leading-relaxed">
                  {siteConfig.fullTitle}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              This route serves as the designated entry point for portal
              authentication. In <strong className="text-foreground">Phase One — Part 1</strong>,
              only the technical foundation, database setup, official ITF
              branding, application themes, and public landing page are
              implemented.
            </p>
            <div className="rounded-xl border border-border/80 bg-surface-alt p-4 text-xs leading-relaxed text-foreground sm:text-sm">
              Super Admin onboarding, secure sign-in, role-based access control,
              and administrative dashboards will be connected to this entry
              point in <strong className="text-brand-text">Part 2</strong>.
            </div>
          </CardContent>

          <Separator />

          <CardFooter className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button
              asChild
              size="lg"
              className="w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-[var(--itf-crimson-hover)] sm:w-auto"
            >
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Return to Landing Page</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full rounded-lg sm:w-auto"
            >
              <Link href="/#features">Explore Key Features</Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
