import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/effects/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SocialIcon } from "@/components/ui/social-icon";
import { contact, socialProfiles } from "@/data/contact";

export function Contact() {
  return (
    <section id="contact" className="section-space bg-coal">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <h2 className="title-xl uppercase">Let&rsquo;s build something great.</h2>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-bone/75">
            Have an interesting idea, technical challenge or collaboration
            opportunity? Let&rsquo;s connect and explore what&rsquo;s possible.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={contact.whatsapp.href}>
              <SocialIcon id="whatsapp" className="size-5 shrink-0" />
              Message on WhatsApp
            </ButtonLink>
            <ButtonLink href={contact.email.href} variant="outline">
              <SocialIcon id="email" className="size-5 shrink-0" />
              Send an email
            </ButtonLink>
          </div>
          <p className="mt-6 flex flex-col gap-1 text-ash sm:flex-row sm:gap-6">
            <span>{contact.whatsapp.value}</span>
            <span className="break-all">{contact.email.value}</span>
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:self-end xl:col-span-4 xl:col-start-9" delay={0.12}>
          <ul className="border-t border-bone/15">
            {socialProfiles.map((profile) => (
              <li key={profile.id} className="border-b border-bone/15">
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5 transition-colors hover:text-gold-light"
                >
                  <SocialIcon id={profile.id} className="size-5 shrink-0 text-gold" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-medium">
                      {profile.label}
                    </span>
                    <span className="block truncate text-sm text-ash">{profile.value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-gold transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
