import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "Microsoft and cloud solutions for financial services, manufacturing & retail, healthcare, education and the public sector.",
};

const why = [
  "We learn your sector's regulations, terminology and pressures before proposing anything",
  "Proven solution patterns adapted to how your organisation works",
  "Security and compliance designed in from day one",
  "A focus on measurable outcomes, not just technology",
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        image="/images/industries-hero.jpg"
        light="Industry"
        bold="Solutions"
        crumbs={[{ href: "/", label: "Home" }, { label: "Industries" }]}
        lead={<p>Technology shaped around the challenges, regulations and opportunities of your sector.</p>}
      />

      <section aria-labelledby="ind-list-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="ind-list-title"
            eyebrow="Sectors we serve"
            light="Solutions for"
            bold="every industry"
            align="center"
            intro={<p>Every sector has its own pressures. Explore how we help organisations like yours.</p>}
          />
          <ul className="mt-16 space-y-10">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <li key={ind.slug}>
                  <article className="grid items-stretch overflow-hidden rounded-lg border border-line bg-white lg:grid-cols-2">
                    <div className={`relative min-h-72 ${i % 2 ? "lg:order-2" : ""}`}>
                      <Image src={ind.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center p-8 sm:p-12">
                      <Icon className="h-9 w-9 text-neutral-900" aria-hidden="true" />
                      <h3 className="mt-4 text-2xl font-bold text-neutral-900 sm:text-3xl">{ind.name}</h3>
                      <span className="rule mt-5" aria-hidden="true" />
                      <p className="mt-5 text-lg text-stone">{ind.summary}</p>
                      <Link href={`/industries/${ind.slug}/`} className="btn btn-outline mt-8 self-start">
                        Find out more<span className="sr-only"> about {ind.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="partner-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="partner-title"
            light="Choose a partner that understands"
            bold="your challenges"
            intro={<p>Generic technology rarely fits specialised industries. Here is what makes our approach different.</p>}
          />
          <ul className="space-y-4">
            {why.map((w) => (
              <li key={w} className="flex items-start gap-4 rounded-lg bg-white p-6 shadow-sm">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="pt-1 text-neutral-900">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand light="Let's talk about" bold="your industry" />
    </>
  );
}
