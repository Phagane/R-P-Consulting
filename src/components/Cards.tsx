import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import type { Industry } from "@/content/industries";
import { ServiceMark } from "./ServiceMark";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={s.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-neutral-950/20" />
      </div>
      <div className="relative flex flex-1 flex-col p-7 pt-10">
        <span
          className={`absolute -top-7 left-7 inline-flex h-14 min-w-14 items-center justify-center rounded-md px-3 shadow-lg ${
            s.logos ? "bg-white ring-1 ring-black/5" : "bg-neutral-900 text-white"
          }`}
        >
          <ServiceMark icon={s.icon} logos={s.logos} logoClass="h-8" iconClass="h-7 w-7" />
        </span>
        <h3 className="text-xl font-bold text-neutral-900">{s.name}</h3>
        <p className="mt-3 flex-1 text-stone">{s.summary}</p>
        <Link href={`/services/${s.slug}/`} className="btn btn-outline mt-6 self-start">
          Find out more<span className="sr-only"> about {s.name}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/** Closes the services grid: an invitation to talk when no single service fits. */
export function ServicesCtaCard() {
  return (
    <article className="relative isolate flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-lg bg-neutral-950 p-8 text-white sm:p-10">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]"
      />
      <div>
        <p className="eyebrow text-neutral-400">Not sure where to start?</p>
        <h3 className="mt-4 max-w-md text-3xl font-light sm:text-4xl">
          Let&apos;s find the <span className="font-bold">right fit together.</span>
        </h3>
        <p className="mt-4 max-w-md text-neutral-300">
          Most projects touch more than one service. Tell us what you want to achieve and we&apos;ll
          recommend a practical first step.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/contact/" className="btn btn-white">
          Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/services/" className="btn btn-outline-light">
          Compare services
        </Link>
      </div>
    </article>
  );
}

export function IndustryTile({ i, className = "" }: { i: Industry; className?: string }) {
  const Icon = i.icon;
  return (
    <Link
      href={`/industries/${i.slug}/`}
      className={`group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-lg p-7 text-white ${className}`}
    >
      <Image
        src={i.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral-950/95 via-neutral-950/60 to-neutral-950/10 transition-colors duration-300 group-hover:from-neutral-950" />
      <Icon className="h-8 w-8 text-white" aria-hidden="true" />
      <h3 className="mt-3 text-2xl font-bold">{i.name}</h3>
      <p className="mt-2 line-clamp-2 text-neutral-100">{i.summary}</p>
      <span className="mt-4 inline-flex items-center gap-2 font-heading text-sm font-semibold text-neutral-300">
        Explore <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
