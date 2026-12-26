"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
      <h1 className="title-xl">Something broke on this page.</h1>
      <p className="mt-6 max-w-md text-lg text-bone/75">
        Try loading it again. If it keeps happening, come back a little later.
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-9 min-h-12 bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
      >
        Try again
      </button>
    </section>
  );
}
