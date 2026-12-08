import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleAlert, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { IndustryTile } from "@/components/Cards";
import { CtaBand } from "@/components/CtaBand";
import { ServiceMark } from "@/components/ServiceMark";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  return ind ? { title: `${ind.name} IT Solutions`, description: ind.summary } : {};
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        image={ind.image}
        light={ind.heroLight}
        bold={ind.heroBold}
        crumbs={[{ href: "/", label: "Home" }, { href: "/industries/", label: "Industries" }, { label: ind.name }]}
        lead={<p>{ind.summary}</p>}
      >
        <Link href="/contact/" className="btn btn-white">
          Speak to a specialist <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Intro + challenges */}
      <section aria-labelledby="intro-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="intro-title" eyebrow={ind.name} light="Technology that understands" bold="your sector" />
            <div className="prose-rp mt-8 text-lg text-stone">
              {ind.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-ivory p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-neutral-900">Common challenges we solve</h2>
            <span className="rule mt-5" aria-hidden="true" />
            <ul className="mt-7 space-y-5">
              {ind.challenges.map((c) => (
                <li key={c} className="flex gap-4">
                  <CircleAlert className="mt-0.5 h-6 w-6 shrink-0 text-neutral-900" aria-hidden="true" />
                  <span className="text-neutral-900">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="bg-neutral-900 py-20 text-white sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="solutions-title"
            tone="dark"
            align="center"
            light="How we"
            bold="help"
            intro={<p>Proven solutions, adapted to the way your organisation works.</p>}
          />
          <ul className="mt-16 grid gap-6 md:grid-cols-2">
            {ind.solutions.map((sol) => {
              const svc = getService(sol.service);
              return (
                <li key={sol.title} className="flex flex-col rounded-lg border border-white/10 bg-neutral-800/60 p-8">
                  {svc && (
                    <span className="flex">
                      <ServiceMark icon={svc.icon} logos={svc.logos} logoClass="h-9" iconClass="h-8 w-8 text-white" />
                    </span>
                  )}
                  <h3 className="mt-4 text-xl font-bold">{sol.title}</h3>
                  <p className="mt-2 flex-1 text-neutral-100">{sol.body}</p>
                  {svc && (
                    <Link
                      href={`/services/${svc.slug}/`}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-heading text-sm font-semibold text-neutral-300 hover:text-white"
                    >
                      {svc.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Outcomes */}
      <section aria-labelledby="outcomes-title" className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src={ind.image} alt={ind.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading id="outcomes-title" light="The outcomes" bold="you can expect" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {ind.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-3 rounded-lg border border-line p-5 font-heading font-semibold text-neutral-900">
                  <TrendingUp className="h-5 w-5 shrink-0 text-neutral-600" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section aria-labelledby="others-title" className="bg-ivory py-20 sm:py-24">
        <div className="container-site">
          <h2 id="others-title" className="text-2xl font-light text-neutral-900 sm:text-3xl">
            Other <span className="font-bold">industries</span>
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <IndustryTile i={o} className="h-full min-h-64" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand light="Transform your" bold={`${ind.name.toLowerCase()} organisation`} />
    </>
  );
}
