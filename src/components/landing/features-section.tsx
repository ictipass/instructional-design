import {
  BookOpen,
  ChartNoAxesCombined,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { LANDING_FEATURES } from "../../config/site";
import type { FeatureItem } from "../../types";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

function FeatureIcon({
  iconName,
}: {
  iconName: FeatureItem["iconName"];
}) {
  const iconClass = "size-5";

  switch (iconName) {
    case "ClipboardCheck":
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case "ChartNoAxesCombined":
      return <ChartNoAxesCombined className={iconClass} aria-hidden="true" />;
    case "BookOpen":
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case "GraduationCap":
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case "ClipboardList":
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case "TrendingUp":
      return <TrendingUp className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Key Features section displaying six non-clickable institutional capability cards.
 */
export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-border/60 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-4 rounded-full border-brand-border bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-text"
          >
            Key Features
          </Badge>

          <h2
            id="features-heading"
            className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            Everything Needed for Effective Training Development.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            An integrated approach to identifying training needs, developing
            instructional programmes and measuring their impact.
          </p>
        </div>

        {/* Six Feature Cards Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_FEATURES.map((feature, index) => (
            <Card
              key={feature.id}
              className="group relative flex flex-col justify-between overflow-hidden border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-border hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className="h-1 w-full bg-transparent transition-colors duration-200 group-hover:bg-primary"
              />

              <CardHeader className="pb-3">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-text transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                    <FeatureIcon iconName={feature.iconName} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <CardTitle className="font-heading text-lg font-semibold leading-snug text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <div className="pt-1">
                  <Badge
                    variant="secondary"
                    className="rounded-md border border-border/60 text-[11px] font-medium text-muted-foreground"
                  >
                    {feature.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
