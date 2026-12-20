import {
  Award,
  Layers,
  Presentation,
  SearchCheck,
  Target,
} from "lucide-react";
import { WORKFLOW_STAGES } from "../../config/site";
import type { WorkflowStage } from "../../types";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

function StageIcon({ iconName }: { iconName: WorkflowStage["iconName"] }) {
  const iconClass = "size-5";

  switch (iconName) {
    case "SearchCheck":
      return <SearchCheck className={iconClass} aria-hidden="true" />;
    case "Target":
      return <Target className={iconClass} aria-hidden="true" />;
    case "Layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "Presentation":
      return <Presentation className={iconClass} aria-hidden="true" />;
    case "Award":
      return <Award className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Five-stage connected workflow illustrating how the ITF IDS operates.
 */
export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-heading"
      className="border-b border-border/60 bg-surface-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-4 rounded-full border-brand-border bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-text"
          >
            How It Works
          </Badge>

          <h2
            id="workflow-heading"
            className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            From Training Needs to Measurable Results.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            The system supports a structured approach to identifying
            organizational challenges, developing appropriate training
            interventions and evaluating their outcomes.
          </p>
        </div>

        {/* Desktop Connected 5-Stage Pipeline (lg+) & Vertical Connected Flow (< lg) */}
        <div className="relative mt-14">
          {/* Desktop Horizontal Connector Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-[var(--itf-crimson)]/40 via-[var(--itf-crimson)] to-[var(--itf-gold)] lg:block"
          />

          <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-5">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isLast = idx === WORKFLOW_STAGES.length - 1;
              return (
                <li
                  key={stage.step}
                  className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-5"
                >
                  {/* Mobile / Tablet Vertical Connector Line */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute top-12 bottom-[-1.5rem] left-6 w-0.5 -translate-x-1/2 bg-brand-border lg:hidden"
                    />
                  )}

                  {/* Stage Number Node */}
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary font-heading text-sm font-bold text-primary-foreground shadow-sm ring-4 ring-surface-alt">
                    0{stage.step}
                  </div>

                  {/* Stage Card */}
                  <Card className="flex-1 border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-md lg:w-full">
                    <CardContent className="p-5 lg:flex lg:h-full lg:flex-col lg:items-center lg:text-center">
                      <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
                        <StageIcon iconName={stage.iconName} />
                      </div>
                      <h3 className="font-heading text-base font-semibold leading-snug text-foreground">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {stage.description}
                      </p>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
