import { Globe, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "../../config/site";
import { BrandLogo } from "../brand-logo";
import { Separator } from "../ui/separator";

/**
 * Institutional footer with branding, section navigation, contact placeholders, and copyright.
 */
export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="border-t border-border bg-surface-alt text-foreground"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer and Contact Information
      </h2>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Institutional Branding */}
          <div className="lg:col-span-5">
            <BrandLogo size="md" showSubtitle={true} />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-brand-text focus-visible:text-brand-text focus-visible:outline-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.routes.getStarted}
                  className="font-medium text-brand-text transition-colors hover:underline"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Contact Placeholders */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-foreground">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <Globe
                  className="mt-0.5 size-4 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.websiteLabel}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.emailLabel}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.phoneLabel}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.addressLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="font-medium text-foreground">{siteConfig.systemTag}</p>
        </div>
      </div>
    </footer>
  );
}
