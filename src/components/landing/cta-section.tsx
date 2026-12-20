import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "../../config/site";
import { Button } from "../ui/button";

/**
 * Prominent institutional call-to-action banner near the bottom of the landing page.
 */
export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--itf-crimson-deep)]/40 bg-gradient-to-br from-[var(--itf-crimson)] via-[#8e0609] to-[var(--itf-crimson-deep)] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16 lg:px-16">
          {/* Subtle Gold & Radial Ambient Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[var(--itf-gold)]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[var(--itf-gold)] to-transparent opacity-80"
          />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-xs">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>Industrial Training Fund • Instructional Design System</span>
            </div>

            <h2
              id="cta-heading"
              className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Build a More Capable Workforce. Strengthen Organizational
              Performance.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Discover a structured approach to organizational training needs
              assessment, instructional development and training effectiveness
              evaluation with the ITF Instructional Design System.
            </p>

            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-white px-7 text-sm font-bold text-[#8d0000] shadow-md transition-all hover:-translate-y-0.5 hover:bg-neutral-100 hover:text-[#680609] focus-visible:ring-white/60"
              >
                <Link href={siteConfig.routes.getStarted}>
                  <span>Get Started</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
