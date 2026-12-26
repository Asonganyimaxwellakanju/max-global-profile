import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { SocialIcon } from "@/components/ui/social-icon";
import { siteConfig } from "@/config/site";
import { contactChannels } from "@/data/contact";
import { experiences } from "@/data/experiences";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="shell flex flex-col gap-10 py-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <BrandMark className="size-8 text-gold" />
            <span className="font-display text-xl font-semibold tracking-tight">
              {siteConfig.name}
            </span>
          </Link>
          <p className="mt-4 text-ash">{siteConfig.tagline}</p>
          <ul className="mt-4 -ml-3 flex">
            {contactChannels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  aria-label={channel.label}
                  {...(channel.id !== "email" && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="grid size-11 place-items-center text-ash transition-colors hover:text-gold-light"
                >
                  <SocialIcon id={channel.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Experiences">
          <ul className="-my-2 flex flex-wrap gap-x-7">
            {experiences.map((experience) => (
              <li key={experience.id}>
                <Link
                  href={experience.href}
                  className="block py-2 text-sm text-ash transition-colors hover:text-gold-light"
                >
                  {experience.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
