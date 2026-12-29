import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell grid-12 py-24 md:py-40">
      <p className="label col-span-12 text-ink-2">Page not found</p>
      <h1 className="col-span-12 mt-6 font-serif text-display lg:col-span-9">
        This slab is not in the yard.
      </h1>
      <p className="col-span-12 mt-8 max-w-[48ch] text-lede text-ink-2">
        The page may have moved when the site was rebuilt. The stone library and
        the project list are the best places to start again.
      </p>
      <div className="col-span-12 mt-10 flex flex-wrap gap-3">
        <Link href="/materials" className="btn btn-solid">
          Stone library
        </Link>
        <Link href="/projects" className="btn btn-line">
          Projects
        </Link>
        <Link href="/" className="btn btn-line">
          Home
        </Link>
      </div>
    </section>
  );
}
