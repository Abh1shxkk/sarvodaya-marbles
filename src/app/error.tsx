"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="shell py-24 md:py-40">
      <p className="label text-ink-2">Something broke</p>
      <h1 className="mt-6 max-w-[16ch] font-serif text-title">
        Unable to load this page.
      </h1>
      <p className="mt-6 max-w-[48ch] text-ink-2">
        The fault is on our side. Try again, and if it keeps happening, call us
        on +91 11 2681 5440.
      </p>
      <button type="button" onClick={reset} className="btn btn-solid mt-10">
        Try again
      </button>
    </section>
  );
}
