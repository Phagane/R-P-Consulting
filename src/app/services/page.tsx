import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, Layers, LifeBuoy, Scale, UserCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { ServiceMark } from "@/components/ServiceMark";
import { services } from "@/content/services";
import { generalFaqs } from "@/content/process";

export const metadata: Metadata = {
  title: "IT Consulting Services",
  description:
    "Microsoft 365, Dynamics 365, Power Platform, Azure, managed IT, AI and custom software services from R & P Consulting.",
};

const benefits = [
  { icon: Layers, title: "End-to-end Microsoft expertise", body: "Productivity, business apps, cloud and data, connected by one team." },
  { icon: UserCheck, title: "Senior, hands-on consultants", body: "Experienced specialists who do the work, not just the sales pitch." },
  { icon: Scale, title: "Independent, honest advice", body: "Recommendations based on your needs, with no hidden agendas." },
  { icon: Clock3, title: "Fast time to value", body: "Quick wins first, then a roadmap that builds momentum." },
  { icon: BadgeCheck, title: "Proven methodology", body: "A structured six-step approach that keeps projects on track." },
  { icon: LifeBuoy, title: "Support that lasts", body: "Training, support and optimisation long after go-live." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/services-hero.jpg"
        position="center 35%"
        light="IT Consulting"
        bold="Services"
        crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
        lead={<p>Accelerate your Microsoft cloud journey with a partner who understands both the technology and your business.</p>}
      />

      <section aria-labelledby="intro-title" className="py-20 sm:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading id="intro-title" light="What can cloud consulting" bold="do for your business?" />
          <div className="prose-rp text-lg text-stone">
            <p>
              The right technology choices make a measurable difference to how your business plans,
              operates and grows. The wrong ones create cost, complexity and risk.
            </p>
            <p>
              R &amp; P Consulting helps you choose well, implement properly and get lasting value,
              whether you&apos;re moving to the cloud, connecting your business systems or putting AI to
              work.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating service rows */}
      <section aria-labelledby="list-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="list-title" eyebrow="Our services" light="Everything you need," bold="under one roof" align="center" />
          <ul className="mt-16 space-y-10">
            {services.map((s, i) => {
              return (
                <li key={s.slug}>
                  <article className="grid overflow-hidden rounded-lg bg-white shadow-sm lg:grid-cols-2">
                    <div className={`relative min-h-64 ${i % 2 ? "lg:order-2" : ""}`}>
                      <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center p-8 sm:p-12">
                      <span
                        className={`inline-flex h-12 items-center self-start rounded-md ${
                          s.logos ? "" : "w-12 justify-center bg-neutral-900 text-white"
                        }`}
                      >
                        <ServiceMark icon={s.icon} logos={s.logos} logoClass="h-10" iconClass="h-6 w-6" />
                      </span>
                      <h3 className="mt-5 text-2xl font-bold text-neutral-900 sm:text-3xl">{s.name}</h3>
                      <p className="mt-3 text-lg text-stone">{s.summary}</p>
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {s.offerings.slice(0, 4).map((o) => (
                          <li key={o} className="flex gap-2 text-sm text-neutral-900">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden="true" />
                            {o}
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${s.slug}/`} className="btn btn-outline mt-8 self-start">
                        Find out more<span className="sr-only"> about {s.name}</span>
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

      {/* Benefits band */}
      <section aria-labelledby="benefits-title" className="bg-neutral-900 py-20 text-white sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="benefits-title"
            tone="dark"
            align="center"
            light="Benefits of partnering with"
            bold="R & P Consulting"
            intro={<p>Expertise, structure and support that make your technology investment pay off.</p>}
          />
          <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, body }) => (
              <li key={title} className="text-center">
                <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-neutral-100">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps subject="your Microsoft cloud journey" />
      <FaqList items={generalFaqs} title="Common questions about working with us" />
      <CtaBand light="Get started with" bold="cloud consulting" />
    </>
  );
}
