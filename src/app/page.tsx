import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Briefcase,
  CloudUpload,
  Code2,
  Cpu,
  FlaskConical,
  HeartHandshake,
  Headset,
  KanbanSquare,
  Rocket,
  Users,
  Wrench,
  Check,
} from "lucide-react";
import { ScrollVideoHero } from "@/components/ScrollVideoHero";
import { SectionHeading } from "@/components/ui";
import { ServiceCard, ServicesCtaCard, IndustryTile } from "@/components/Cards";
import { ContactSection } from "@/components/ContactSection";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { site } from "@/config/site";

const whyUs = [
  { title: "Improve customer experience", body: "Deliver exceptional service and build relationships that last." },
  { title: "Increase agility", body: "Adapt quickly to market changes and new opportunities." },
  { title: "Enhance operational efficiency", body: "Streamline processes to achieve more with less." },
];

const pillars = [
  { icon: HeartHandshake, title: "Understanding your customers", body: "Gain the insight to meet and anticipate their needs." },
  { icon: Users, title: "Engaging your employees", body: "Create a connected environment where people do their best work." },
  { icon: Cpu, title: "Implementing smart systems", body: "Use integrated solutions that work seamlessly together." },
];

const capabilities = [
  { icon: FlaskConical, title: "Testing" },
  { icon: Headset, title: "Support" },
  { icon: Code2, title: "Development" },
  { icon: Boxes, title: "System Architecture" },
  { icon: Rocket, title: "Digital Enablement" },
  { icon: Wrench, title: "Implementation Consultancy" },
  { icon: KanbanSquare, title: "Project Management" },
  { icon: CloudUpload, title: "Cloud Enablement" },
  { icon: Briefcase, title: "Business Consultancy" },
];

export default function Home() {
  return (
    <>
      {/* Scrolling plays the film: Cape Town at dusk under Table Mountain, in 4K.
          The file has a keyframe every 6 frames, so it follows the scroll frame by frame. */}
      <ScrollVideoHero poster="/images/home-hero-poster.jpg" video="/videos/hero-main-4k-scrub.mp4" seekable>
        <h1 id="page-title" className="text-5xl font-light sm:text-6xl lg:text-7xl">
          IT Consulting &amp;
          <span className="block font-bold">Cloud Solutions</span>
        </h1>
        <span className="rule mt-8 w-24" aria-hidden="true" />
        <p className="mt-7 max-w-2xl text-lg text-neutral-100 sm:text-xl">
          Turn technology into your competitive advantage{" "}
          <em className="font-semibold text-neutral-300 not-italic">with R&nbsp;&amp;&nbsp;P Consulting.</em>
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Link href="/contact/" className="btn btn-white">
            Book a consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/services/" className="btn btn-outline-light">
            Explore our services
          </Link>
        </div>
      </ScrollVideoHero>

      {/* Welcome */}
      <section aria-labelledby="welcome-title" className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="welcome-title" light="Welcome to" bold="R & P Consulting" stacked />
            <div className="prose-rp mt-8 text-lg text-stone">
              <p>
                <strong className="font-semibold text-neutral-900">
                  We simplify technology so you can focus on growing your business.
                </strong>{" "}
                As an independent consultancy specialising in Microsoft and cloud solutions, we
                design strategies around the unique needs of each client.
              </p>
              <p>
                Partner with us and gain the tools, insight and support to grow with confidence,
                from the first conversation and a clear roadmap, through delivery, to ongoing
                optimisation.
              </p>
            </div>
            <Link href="/about/" className="btn btn-outline mt-9">
              More about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <figure className="overflow-hidden rounded-lg bg-neutral-950 shadow-[0_30px_60px_-35px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/home-team.jpg"
                alt="A team of consultants collaborating around a table in a modern office"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center gap-5 px-7 py-6 text-white sm:px-8">
              <span className="h-10 w-[3px] shrink-0 bg-white" aria-hidden="true" />
              <p className="font-heading text-lg font-light sm:text-xl">
                One partner for <strong className="font-bold">strategy, delivery and support.</strong>
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              id="services-title"
              eyebrow="What we do"
              light="Solutions that"
              bold="fit your business"
              intro={<p>From modern workplaces to intelligent automation, we cover the full Microsoft cloud.</p>}
            />
            <Link href="/services/" className="btn btn-black shrink-0">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-20 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceCard s={s} />
              </li>
            ))}
            <li className="lg:col-span-2">
              <ServicesCtaCard />
            </li>
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section aria-labelledby="why-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="why-title"
            light="Why choose"
            bold="R & P Consulting?"
            align="center"
            intro={
              <p>
                Since {site.foundedYear}, we&apos;ve helped organisations get more from their technology,
                and more from their people.
              </p>
            }
          />
          <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {whyUs.map((r) => (
              <li key={r.title} className="rounded-lg border border-line bg-white p-8 text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-neutral-50 text-neutral-700">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-neutral-900">{r.title}</h3>
                <p className="mt-2 text-stone">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Transformation band (photo) */}
      <section aria-labelledby="transform-title" className="relative isolate overflow-hidden bg-neutral-950 py-20 text-white sm:py-28">
        <Image src="/images/services-hero.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-neutral-950/90" />
        <div className="container-site">
          <SectionHeading
            id="transform-title"
            tone="dark"
            align="center"
            light="Enable business transformation"
            bold="with software solutions"
            stacked
            intro={<p>We believe success in today&apos;s world comes from three things done well.</p>}
          />
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li key={title} className="text-center">
                <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/40 text-neutral-300">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-neutral-100">{body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 text-center">
            <Link href="/contact/" className="btn btn-white">
              Find out more today <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-title" className="py-20 sm:py-28">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              id="industries-title"
              eyebrow="Industries"
              light="Expertise in"
              bold="your industry"
              intro={<p>Solutions shaped around the challenges and regulations of your sector.</p>}
            />
            <Link href="/industries/" className="btn btn-outline shrink-0">
              All industries <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {industries.map((i, idx) => (
              <li key={i.slug} className={idx < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <IndustryTile i={i} className="h-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leading-provider band */}
      <section aria-labelledby="band-title" className="bg-neutral-800 py-16 text-white">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 id="band-title" className="max-w-2xl text-2xl font-light sm:text-3xl">
            R &amp; P Consulting: your trusted advisor for
            <span className="block font-bold text-neutral-300">Microsoft &amp; cloud solutions</span>
          </h2>
          <Link href="/contact/" className="btn btn-white shrink-0">
            Work with us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Holistic technology experience */}
      <section aria-labelledby="holistic-title" className="py-20 sm:py-28">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              id="holistic-title"
              eyebrow="End-to-end delivery"
              light="A holistic"
              bold="technology experience"
              intro={
                <>
                  <p>
                    <strong className="font-semibold text-neutral-900">
                      One accountable team from strategy to support.
                    </strong>{" "}
                    Our consultants guide you through every stage, so your solution is designed,
                    built and supported by people who know it inside out.
                  </p>
                </>
              }
            />
            <ul className="grid content-center gap-4 sm:grid-cols-2">
              {[
                "Customer relationship management",
                "Project & resource management",
                "Process automation",
                "Adoption & change management",
              ].map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-lg bg-ivory p-5 font-heading font-semibold text-neutral-900">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title }) => (
              <li key={title} className="group flex items-center gap-4 bg-white p-7 transition-colors duration-200 hover:bg-neutral-900">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-neutral-50 text-neutral-700 transition-colors duration-200 group-hover:bg-white group-hover:text-neutral-950">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-heading text-lg font-semibold text-neutral-900 transition-colors duration-200 group-hover:text-white">
                  {title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
