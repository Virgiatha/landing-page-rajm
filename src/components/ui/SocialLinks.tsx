import type { SocialLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { isHttpUrl } from "@/lib/links";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

type SocialLinksProps = {
  socials: SocialLink[];
  variant?: "chips" | "icons";
  className?: string;
};

export function SocialLinks({ socials, variant = "chips", className }: SocialLinksProps) {
  const iconsOnly = variant === "icons";
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map((social) => {
        const Icon = icons[social.icon];
        const realHref = isHttpUrl(social.href) ? social.href : undefined;

        if (realHref) {
          return (
            <li key={social.label}>
              <a
                href={realHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={cn(
                  "inline-flex min-h-11 items-center justify-center text-on-surface-variant transition-colors duration-160 ease-system hover:bg-surface-tray hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  iconsOnly
                    ? "h-11 w-11 rounded-pill bg-surface-card ring-1 ring-hairline"
                    : "gap-2 rounded-pill border border-hairline-strong bg-surface-card px-4 text-button font-medium text-on-surface",
                )}
              >
                <Icon className={iconsOnly ? "h-5 w-5" : "h-4 w-4"} />
                {iconsOnly ? null : <span>{social.label}</span>}
              </a>
            </li>
          );
        }

        // Placeholder URLs stay visible as coming-soon labels instead of dead links.
        return (
          <li key={social.label}>
            <span
              title="Tautan belum tersedia"
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-pill bg-surface-tray text-on-surface-variant",
                iconsOnly
                  ? "px-3 text-caption font-medium"
                  : "px-4 text-button font-medium",
              )}
            >
              <Icon className={iconsOnly ? "h-4 w-4" : "h-4 w-4"} />
              {iconsOnly ? (
                <span>Segera</span>
              ) : (
                <>
                  <span>{social.label}</span>
                  <span className="text-caption">Segera</span>
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
