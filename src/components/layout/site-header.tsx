"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import * as m from "framer-motion/m";
import { BrandMark } from "@/components/ui/brand-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { navItems, siteConfig } from "@/config/site";
import { experiences } from "@/data/experiences";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/cn";

const sectionIds = navItems.map((item) => item.section);

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(sectionIds, isHome);
  const current = isHome ? activeSection : "experiences";

  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The menu only exists below the desktop breakpoint
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && menuRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
        scrolled ? "border-line bg-ink" : "border-transparent",
      )}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Brand />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const active = item.section === current;
              return (
                <li key={item.section}>
                  <Link
                    href={item.href}
                    aria-current={active ? (isHome ? "location" : "true") : undefined}
                    className={cn(
                      "relative block py-2 text-sm transition-colors",
                      active ? "text-bone" : "text-bone/75 hover:text-bone",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href="/#experiences">Explore Experiences</ButtonLink>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            <Menu aria-hidden className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-bone backdrop:bg-ink"
      >
        <div className="flex min-h-full flex-col">
          <div className="shell flex h-18 shrink-0 items-center justify-between">
            <Brand onClick={closeMenu} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="-mr-3 grid size-12 place-items-center"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-between gap-10 py-8">
            <ul>
              {navItems.map((item, index) => (
                <m.li
                  key={item.section}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={item.section === current ? "true" : undefined}
                    className={cn(
                      "block py-3 font-display text-3xl font-medium tracking-tight",
                      item.section === current ? "text-gold" : "text-bone",
                    )}
                  >
                    {item.label}
                  </Link>
                </m.li>
              ))}
            </ul>

            <div>
              <ButtonLink href="/#experiences" className="w-full" onClick={closeMenu}>
                Explore Experiences
              </ButtonLink>
              <ul className="mt-6 grid grid-cols-2 gap-x-6">
                {experiences
                  .filter((experience) => experience.href !== "/")
                  .map((experience) => (
                    <li key={experience.id}>
                      <Link
                        href={experience.href}
                        onClick={closeMenu}
                        aria-current={pathname === experience.href ? "page" : undefined}
                        className="block py-2.5 text-ash hover:text-bone aria-[current=page]:text-gold"
                      >
                        {experience.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3">
      <BrandMark className="size-7 text-gold" />
      <span className="font-display text-base font-semibold tracking-tight whitespace-nowrap">
        {siteConfig.name}
      </span>
    </Link>
  );
}
