import type { Metadata } from "next";
import { Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "../components/theme-provider";
import { siteConfig } from "../config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.fullTitle} — Workforce Development & Training Evaluation`,
    template: `%s | ${siteConfig.shortName} — ${siteConfig.organizationShort}`,
  },
  description: siteConfig.description,
  keywords: [
    "Industrial Training Fund",
    "ITF",
    "Instructional Design System",
    "IDS",
    "Training Needs Assessment",
    "Workforce Development",
    "Instructional Programme Development",
    "Training Evaluation",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
