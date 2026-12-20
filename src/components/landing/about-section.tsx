import { Building2, Compass, LineChart, Users } from "lucide-react";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

const ABOUT_PILLARS = [
  {
    title: "Organizational Assessment",
    description:
      "Systematically capture workplace performance challenges and training prerequisites across participating institutions.",
    icon: Building2,
  },
  {
    title: "Workforce Development",
    description:
      "Align competency-building initiatives with real organizational capability needs and national skills standards.",
    icon: Users,
  },
  {
    title: "Instructional Planning",
    description:
      "Translate verified competency gaps into structured instructional programmes tailored for effective delivery.",
    icon: Compass,
  },
  {
    title: "Performance Improvement",
    description:
      "Evaluate training outcomes objectively so interventions produce meaningful gains in organizational effectiveness.",
    icon: LineChart,
  },
] as const;

/**
 * About the Instructional Design System section.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border/60 bg-surface-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <Badge
              variant="outline"
              className="mb-4 rounded-full border-brand-border bg-brand-soft px-3.5 py-1 text-xs font-semibold text-brand-text"
            >
              About the System
            </Badge>

            <h2
              id="about-heading"
              className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              A Smarter Approach to Organizational Training and Development.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                The Instructional Design System is an integrated platform
                developed to support organizations in identifying workforce
                training needs and addressing performance gaps through
                structured instructional development and evaluation.
              </p>
              <p>
                The system supports the complete training lifecycle, from
                organizational assessment and identification of training
                requirements to instructional programme development, training
                delivery support and post-training evaluation.
              </p>
              <p>
                By providing a structured approach to training analysis and
                evaluation, the platform helps ITF and participating
                organizations make informed decisions and focus training
                interventions on areas where they can produce meaningful
                improvements in organizational performance.
              </p>
            </div>

            <div className="mt-7 rounded-xl border-l-4 border-primary bg-card p-4 shadow-xs">
              <p className="text-sm font-medium text-foreground">
                Institutional Alignment
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Designed specifically for the Industrial Training Fund (ITF) to
                connect diagnostic assessment, instructional planning, and
                post-training accountability within a unified framework.
              </p>
            </div>
          </div>

          {/* Right 4-Pillar Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className="border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-md"
                >
                  <CardContent className="p-6">
                    <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-text">
                      <IconComponent className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
