import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { ServiceMark } from "@/components/ServiceMark";
import { getService, services } from "@/content/services";
import { industries } from "@/content/industries";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const relatedIndustries = industries.filter((i) => i.solutions.some((x) => x.service === s.slug));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        image={s.image}
        light={s.heroLight}
        bold={s.heroBold}
        crumbs={[{ href: "/", label: "Home" }, { href: "/services/", label: "Services" }, { label: s.name }]}
        lead={<p>{s.summary}</p>}
      >
        <Link href="/contact/" className="btn btn-white">
          Talk to a consultant <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Overview + what's included */}
      <section aria-labelledby="overview-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading id="overview-title" eyebrow="Overview" light="How we help with" bold={s.name} />
            <div className="prose-rp mt-8 text-lg text-stone">
              {s.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg">
              <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
          <aside aria-labelledby="included-title" className="self-start rounded-lg bg-neutral-900 p-8 text-white sm:p-10 lg:sticky lg:top-32">
            <h2 id="included-title" className="text-2xl font-bold">What&apos;s included</h2>
            <span className="rule mt-5" aria-hidden="true" />
            <ul className="mt-7 space-y-4">
              {s.offerings.map((o) => (
                <li key={o} className="flex gap-3 text-neutral-50">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
            <Link href="/contact/" className="btn btn-white mt-9 w-full">
              Request a proposal
            </Link>
          </aside>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="benefits-title" align="center" light="The benefits for" bold="your business" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {s.benefits.map((b) => (
              <li key={b.title} className="rounded-lg bg-white p-8 shadow-sm">
                <CircleCheck className="h-8 w-8 text-neutral-600" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-neutral-900">{b.title}</h3>
                <p className="mt-2 text-stone">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps subject={`your ${s.name} project`} />

      {relatedIndustries.length > 0 && (
        <section aria-labelledby="ind-title" className="bg-neutral-900 py-16 text-white sm:py-20">
          <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 id="ind-title" className="text-2xl font-light sm:text-3xl">
              Tailored for <span className="font-bold text-neutral-300">your industry</span>
            </h2>
            <ul className="flex flex-wrap gap-3">
              {relatedIndustries.map((i) => (
                <li key={i.slug}>
                  <Link
                    href={`/industries/${i.slug}/`}
                    className="inline-flex min-h-11 items-center rounded-md border border-white/25 px-5 font-heading text-sm font-semibold transition-colors duration-200 hover:border-white hover:text-neutral-300"
                  >
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqList items={s.faqs} title={`Frequently asked questions about ${s.name}`} />

      {/* Other services */}
      <section aria-labelledby="other-title" className="border-t border-line bg-ivory py-16 sm:py-20">
        <div className="container-site">
          <h2 id="other-title" className="text-2xl font-light text-neutral-900 sm:text-3xl">
            Explore our <span className="font-bold">other services</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => {
              return (
                <li key={o.slug}>
                  <Link
                    href={`/services/${o.slug}/`}
                    className="group flex h-full flex-col gap-3 rounded-lg bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
                  >
                    <span className="flex h-7 items-center">
                      <ServiceMark icon={o.icon} logos={o.logos} logoClass="h-7" iconClass="h-6 w-6 text-neutral-600" />
                    </span>
                    <span className="font-heading font-semibold text-neutral-900 group-hover:text-neutral-600">{o.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand light={`Ready to get started with`} bold={`${s.name}?`} />
    </>
  );
}
