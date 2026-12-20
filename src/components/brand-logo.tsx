import Image from "next/image";
import { siteConfig } from "../config/site";
import { cn } from "../lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { px: 36, box: "size-9" },
  md: { px: 42, box: "size-10.5" },
  lg: { px: 48, box: "size-12" },
} as const;

/**
 * Official Industrial Training Fund (ITF) emblem paired with the IDS title.
 * Preserves aspect ratio and ensures visibility across Light, Dark, and Gray themes.
 */
export function BrandLogo({
  size = "md",
  showSubtitle = true,
  className,
}: BrandLogoProps) {
  const { px, box } = SIZE_MAP[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-brand-border shadow-xs",
          box
        )}
      >
        <Image
          src={siteConfig.assets.logoPrimary}
          alt="Official Industrial Training Fund (ITF) Nigeria Logo"
          width={px}
          height={px}
          priority={size === "md"}
          className="h-full w-full rounded-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-heading text-sm font-bold tracking-tight text-foreground sm:text-base">
            {siteConfig.name}
          </span>
          <span className="inline-flex shrink-0 items-center rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-primary-foreground">
            {siteConfig.shortName}
          </span>
        </div>
        {showSubtitle && (
          <span className="truncate text-[11px] font-medium text-muted-foreground">
            {siteConfig.organization} ({siteConfig.organizationShort})
          </span>
        )}
      </div>
    </div>
  );
}
