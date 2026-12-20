import type { AppTheme, FeatureItem, NavItem, WorkflowStage } from "../types";

/**
 * Theme display metadata used by the theme switcher across the application.
 */
export const THEME_OPTIONS: ReadonlyArray<{
  value: AppTheme;
  label: string;
  description: string;
}> = [
  {
    value: "light",
    label: "Light",
    description: "Clean institutional bright interface",
  },
  {
    value: "dark",
    label: "Dark",
    description: "Comfortable low-light executive contrast",
  },
  {
    value: "gray",
    label: "Gray",
    description: "Balanced neutral slate workspace",
  },
];

/**
 * Centralized application metadata, navigation, contact placeholders, and landing content.
 */
export const siteConfig = {
  name: "Instructional Design System",
  shortName: "IDS",
  organization: "Industrial Training Fund",
  organizationShort: "ITF",
  fullTitle: "ITF Instructional Design System (IDS)",
  description:
    "An integrated digital platform developed for the Industrial Training Fund (ITF) to identify organizational training needs, analyse performance gaps, develop instructional programmes, support training delivery, and evaluate training effectiveness.",
  routes: {
    home: "/#top",
    /** Placeholder destination connected to the authentication entry point in Phase One — Part 2. */
    getStarted: "/get-started",
    healthApi: "/api/health",
  },
  assets: {
    logoPrimary: "/logos/itf-logo.jpeg",
    logoIcon: "/logos/itf-icon.png",
  },
  navLinks: [
    { label: "Home", href: "/#top" },
    { label: "About the System", href: "/#about" },
    { label: "Key Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact", href: "/#contact" },
  ] satisfies ReadonlyArray<NavItem>,
  contact: {
    websiteLabel: "[Official ITF Website Placeholder]",
    websiteUrl: "https://www.itf.gov.ng",
    emailLabel: "[Official ITF IDS Contact Email Placeholder]",
    addressLabel: "[Official ITF Headquarters / Area Office Address Placeholder]",
    phoneLabel: "[Official ITF Contact Telephone Placeholder]",
  },
  copyright: "© 2026 Industrial Training Fund. All Rights Reserved.",
  systemTag: "Instructional Design System (IDS).",
} as const;

export const LANDING_FEATURES: ReadonlyArray<FeatureItem> = [
  {
    id: "training-needs-assessment",
    title: "Training Needs Assessment",
    description:
      "Identify workforce knowledge, skills and competency gaps through structured organizational training needs assessments.",
    iconName: "ClipboardCheck",
    category: "Diagnostic Stage",
  },
  {
    id: "organizational-performance-analysis",
    title: "Organizational Performance Analysis",
    description:
      "Examine organizational performance challenges and identify the underlying factors affecting efficiency and effectiveness.",
    iconName: "ChartNoAxesCombined",
    category: "Analysis Stage",
  },
  {
    id: "instructional-programme-development",
    title: "Instructional Programme Development",
    description:
      "Support the development of structured instructional programmes based on identified training needs and competency requirements.",
    iconName: "BookOpen",
    category: "Design Stage",
  },
  {
    id: "training-delivery-support",
    title: "Training Delivery Support",
    description:
      "Support the coordination and delivery of relevant training programmes designed to address identified performance gaps.",
    iconName: "GraduationCap",
    category: "Delivery Stage",
  },
  {
    id: "post-training-evaluation",
    title: "Post-Training Evaluation",
    description:
      "Evaluate training outcomes and assess whether instructional interventions have achieved their intended objectives.",
    iconName: "ClipboardList",
    category: "Review Stage",
  },
  {
    id: "training-effectiveness-measurement",
    title: "Training Effectiveness Measurement",
    description:
      "Measure the contribution of training interventions to workforce development and organizational performance improvement.",
    iconName: "TrendingUp",
    category: "Impact Stage",
  },
];

export const WORKFLOW_STAGES: ReadonlyArray<WorkflowStage> = [
  {
    step: 1,
    title: "Assess Organizational Training Needs",
    description:
      "Identify workforce training requirements through structured organizational assessments and questionnaires.",
    iconName: "SearchCheck",
  },
  {
    step: 2,
    title: "Identify Performance Gaps",
    description:
      "Analyse organizational challenges and distinguish issues that can be addressed through training from those requiring non-training interventions.",
    iconName: "Target",
  },
  {
    step: 3,
    title: "Develop Instructional Programmes",
    description:
      "Use identified training needs and competency gaps to support the development of relevant instructional programmes.",
    iconName: "Layers",
  },
  {
    step: 4,
    title: "Support Training Delivery",
    description:
      "Support the implementation and coordination of instructional programmes designed to address identified training requirements.",
    iconName: "Presentation",
  },
  {
    step: 5,
    title: "Evaluate Training Outcomes",
    description:
      "Assess training results and determine whether the interventions contributed to improved workforce and organizational performance.",
    iconName: "Award",
  },
];
