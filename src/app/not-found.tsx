import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
      <h1 className="title-xl">This path leads nowhere.</h1>
      <p className="mt-6 max-w-md text-lg text-bone/75">
        The page you asked for does not exist, or it has moved.
      </p>
      <ButtonLink href="/" className="mt-9">
        Back to home
      </ButtonLink>
    </section>
  );
}
