import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  onClick?: () => void;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  onClick,
  className,
}: ButtonLinkProps) {
  // Next's Link is for routes; outside addresses need a plain anchor
  const isWeb = href.startsWith("http");
  const Anchor = isWeb || href.startsWith("mailto:") ? "a" : Link;

  return (
    <Anchor
      href={href}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={onClick}
      className={cn(
        "group/button relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 text-sm font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 active:translate-y-px",
        variant === "primary" && "bg-gold text-ink hover:bg-gold-light",
        variant === "outline" &&
          "border border-bone/25 text-bone hover:border-gold hover:text-gold-light",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-500 ease-out-expo group-hover/button:translate-x-1"
      />
    </Anchor>
  );
}
