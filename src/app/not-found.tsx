import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-neutral-950 pt-44 pb-28 text-white">
      <div className="container-site max-w-2xl">
        <p className="eyebrow text-neutral-300">Error 404</p>
        <h1 className="mt-4 text-4xl font-light sm:text-5xl">
          Page <span className="font-bold">not found</span>
        </h1>
        <span className="rule mt-6" aria-hidden="true" />
        <p className="mt-6 text-lg text-neutral-100">
          The page you&apos;re looking for may have moved. Try one of these instead:
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-white">Home</Link>
          <Link href="/services/" className="btn btn-outline-light">Services</Link>
          <Link href="/contact/" className="btn btn-outline-light">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
