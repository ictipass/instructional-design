/**
 * Supported visual themes for the ITF Instructional Design System (IDS).
 */
export type AppTheme = "light" | "dark" | "gray";

/**
 * Navigation item definition for header and footer links.
 */
export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

/**
 * Core feature item displayed in the landing page features section.
 */
export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "ClipboardCheck"
    | "ChartNoAxesCombined"
    | "BookOpen"
    | "GraduationCap"
    | "ClipboardList"
    | "TrendingUp";
  category: string;
}

/**
 * Sequential workflow stage displayed in the "How It Works" section.
 */
export interface WorkflowStage {
  step: number;
  title: string;
  description: string;
  iconName:
    | "SearchCheck"
    | "Target"
    | "Layers"
    | "Presentation"
    | "Award";
}

/**
 * Safe, non-sensitive server-side database connectivity report.
 */
export interface DatabaseHealthStatus {
  connected: boolean;
  configured: boolean;
  provider: "postgresql";
  latencyMs?: number;
  message: string;
  checkedAt: string;
}

/**
 * Generic typed API response envelope for route handlers.
 */
export interface ApiResponse<T> {
  status: "ok" | "degraded" | "error";
  data: T;
  timestamp: string;
}
