import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { siteConfig } from "../../config/site";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";

const HERO_FRAMEWORK_PILLARS = [
  {
    step: "01",
    title: "Training Needs Assessment",
    detail: "Workforce skills & competency gap diagnostics",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Performance Gap Analysis",
    detail: "Training vs. operational factor evaluation",
    icon: ChartNoAxesCombined,
  },
  {
    step: "03",
    title: "Instructional Development",
    detail: "Structured curriculum & programme design",
    icon: BookOpen,
  },
  {
    step: "04",
    title: "Delivery & Outcome Review",
    detail: "Coordinated delivery & impact verification",
    icon: GraduationCap,
  },
] as const;

/**
 * Hero section introducing the ITF Instructional Design System (IDS).
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/60 bg-background pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Grid & Institutional Accent Glow */}
      <div
        aria-hidden="true"
        className="ids-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[var(--brand-soft)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[var(--gold-soft)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Description, Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            <Badge
              variant="outline"
              className="mb-5 gap-2 rounded-full border-brand-border bg-brand-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-text"
            >
              <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Industrial Training Fund • National Workforce Platform</span>
            </Badge>

            <h1
              id="hero-heading"
              className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              Transforming Training Needs into{" "}
              <span className="text-brand-text">
                Measurable Organizational Performance.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              The ITF Instructional Design System provides an integrated digital
              platform for identifying organizational training needs, developing
              effective instructional programmes, supporting training delivery
              and evaluating training outcomes.
            </p>

            {/* Primary & Secondary Call-to-Action Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--itf-crimson-hover)] hover:shadow-md"
              >
                <Link href={siteConfig.routes.getStarted}>
                  <span>Get Started</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 rounded-lg border-border bg-card px-6 text-sm font-semibold text-foreground shadow-xs transition-all hover:bg-muted"
              >
                <Link href="#about">
                  <span>Learn More</span>
                  <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {/* Institutional Architecture Summary Strip (No fake operational stats) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/70 pt-6 text-xs font-medium text-muted-foreground sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                <span>Structured Needs Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
                <span>Evidence-Based Programme Design</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-foreground/60" aria-hidden="true" />
                <span>Post-Training Impact Evaluation</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural IDS System Framework Mockup */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-xl">
              {/* Decorative Floating Tag */}
              <div className="animate-float-gentle pointer-events-none absolute -top-4 right-4 z-10 hidden items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md sm:inline-flex">
                <TrendingUp className="size-3.5 text-brand-text" aria-hidden="true" />
                <span>End-to-End Training Lifecycle</span>
              </div>

              <Card className="relative overflow-hidden border-border/90 bg-card/95 shadow-xl">
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-gradient-to-r from-[var(--itf-crimson)] via-[var(--itf-crimson-deep)] to-[var(--itf-gold)]"
                />

                <CardHeader className="space-y-2 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
                        <Layers className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-heading text-sm font-bold text-foreground">
                          IDS Lifecycle Blueprint
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Workforce &amp; Instructional Architecture
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="rounded-md border border-border/70 text-[10px] font-semibold uppercase tracking-wider"
                    >
                      ITF IDS
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  {HERO_FRAMEWORK_PILLARS.map((pillar) => {
                    const IconComponent = pillar.icon;
                    return (
                      <div
                        key={pillar.step}
                        className="flex items-center gap-3.5 rounded-xl border border-border/75 bg-background/70 p-3.5 transition-colors hover:border-brand-border"
                      >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
                          <IconComponent className="size-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-brand-text">
                              {pillar.step}
                            </span>
                            <h2 className="truncate text-sm font-semibold text-foreground">
                              {pillar.title}
                            </h2>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <Separator className="my-2" />

                  <div className="flex items-center justify-between gap-3 rounded-lg bg-surface-alt px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Methodology Scope
                    </span>
                    <span className="font-semibold text-foreground">
                      Assessment → Design → Delivery → Evaluation
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
