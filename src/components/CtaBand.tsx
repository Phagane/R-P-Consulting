import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  light?: string;
  bold?: string;
  body?: string;
  cta?: string;
};

/** Closing call-to-action band over a photo, used at the foot of most pages. */
export function CtaBand({
  light = "Ready to start your",
  bold = "digital transformation?",
  body = "Book a free, no-obligation consultation with one of our consultants.",
  cta = "Book a consultation",
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-neutral-950 py-20 text-white sm:py-24">
      <Image src="/images/band-servers.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-neutral-950/88" />
      <div className="container-site flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-3xl font-light sm:text-4xl">
            {light} <span className="font-bold">{bold}</span>
          </h2>
          <span className="rule mt-6" aria-hidden="true" />
          <p className="mt-6 text-lg text-neutral-100">{body}</p>
        </div>
        <Link href="/contact/" className="btn btn-white shrink-0">
          {cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
