import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Compass,
  Eye,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  UserRound,
  Users,
  Check,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { site } from "@/config/site";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "R & P Consulting is an independent IT consultancy helping organisations get more from Microsoft 365, Dynamics 365, Azure and AI.",
};

const values = [
  { icon: Handshake, title: "Partnership", body: "We succeed when you succeed, and we build long-term relationships, not one-off projects." },
  { icon: ShieldCheck, title: "Integrity", body: "Honest advice, transparent pricing and doing what we say we'll do." },
  { icon: Lightbulb, title: "Curiosity", body: "We keep learning so our clients benefit from what's next, safely." },
  { icon: Award, title: "Excellence", body: "High standards in every deliverable, from a single setting to a full rollout." },
  { icon: Users, title: "People first", body: "Technology only works when people adopt it, so we design for them." },
  { icon: Target, title: "Outcomes", body: "We measure success by business results, not hours logged." },
];

const expertise = [
  "Microsoft 365 & modern workplace",
  "Dynamics 365 & Power Platform",
  "Microsoft Azure & hybrid cloud",
  "Security, identity & compliance",
  "Data, analytics & Microsoft Fabric",
  "Copilot & applied AI",
];

const reasons = [
  { title: "Independent advice", body: "We recommend what's right for you, not what earns the biggest licence margin." },
  { title: "Senior consultants", body: "You work directly with experienced specialists, not a rotating cast of juniors." },
  { title: "End-to-end delivery", body: "Strategy, implementation and support under one roof." },
  { title: "Practical roadmaps", body: "Clear priorities, realistic budgets and quick wins you can see." },
  { title: "Focus on adoption", body: "Training and change management so new tools actually get used." },
  { title: "Long-term partnership", body: "We stay with you after go-live and keep improving." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/about-hero.jpg"
        light="About"
        bold="R & P Consulting"
        crumbs={[{ href: "/", label: "Home" }, { label: "About Us" }]}
        lead={<p>Independent IT consultants who make Microsoft and cloud technology work for your business.</p>}
      />

      {/* Who we are */}
      <section aria-labelledby="who-title" className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/about-story.jpg"
              alt="Consultants working together around a wooden table with laptops"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading id="who-title" eyebrow="Who we are" light="Technology partners," bold="business minded" />
            <div className="prose-rp mt-8 text-lg text-stone">
              <p>
                Founded in {site.foundedYear}, R &amp; P Consulting helps organisations modernise how they
                work, from secure collaboration and connected business applications to cloud
                infrastructure and practical AI.
              </p>
              <p>
                We combine deep Microsoft expertise with a genuine interest in how your business
                runs. The result is technology that solves real problems, is adopted by your people,
                and keeps delivering value long after go-live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section aria-label="Mission and vision" className="bg-neutral-900 py-20 text-white sm:py-24">
        <div className="container-site grid gap-10 md:grid-cols-2">
          {[
            { icon: Compass, title: "Our mission", body: "To simplify technology for growing organisations, delivering solutions that are secure, adopted and built to last." },
            { icon: Eye, title: "Our vision", body: "To be the most trusted technology advisor for the businesses we serve, known for honest advice and lasting results." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-lg border border-white/10 bg-neutral-800/60 p-8 sm:p-10">
              <Icon className="h-9 w-9 text-white" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold">{title}</h2>
              <span className="rule mt-5" aria-hidden="true" />
              <p className="mt-5 text-lg text-neutral-100">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="values-title" eyebrow="What we stand for" light="Our" bold="values" align="center" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-lg border border-line p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-neutral-50 text-neutral-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-neutral-900">{title}</h3>
                <p className="mt-2 text-stone">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise */}
      <section aria-labelledby="expertise-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="expertise-title"
            eyebrow="Our expertise"
            light="Deep skills across the"
            bold="Microsoft cloud"
            intro={
              <p>
                Our consultants specialise in the Microsoft ecosystem, so we can connect your
                productivity tools, business applications, cloud platform and data into one coherent
                solution.
              </p>
            }
          />
          <ul className="grid content-center gap-4 sm:grid-cols-2">
            {expertise.map((e) => (
              <li key={e} className="flex items-start gap-3 rounded-lg bg-white p-5 font-heading font-semibold text-neutral-900 shadow-sm">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" aria-hidden="true" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why businesses choose us */}
      <section aria-labelledby="reasons-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="reasons-title" light="Why businesses choose" bold="R & P Consulting" align="center" />
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <li key={r.title} className="border-t-2 border-neutral-950 pt-6">
                <span className="font-heading text-sm font-bold text-neutral-600" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-bold text-neutral-900">{r.title}</h3>
                <p className="mt-2 text-stone">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className="bg-ivory py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            id="team-title"
            eyebrow="Leadership"
            light="Meet the"
            bold="team"
            align="center"
            intro={<p>The people who will work alongside you.</p>}
          />
          <ul className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2">
            {team.map((m, idx) => (
              <li key={idx}className="overflow-hidden rounded-lg bg-white shadow-sm">
                <div className="relative flex aspect-[4/3] items-center justify-center bg-neutral-100">
                  {m.photo ? (
                    <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    <UserRound className="h-24 w-24 text-neutral-600/50" aria-hidden="true" />
                  )}
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-neutral-900">{m.name}</h3>
                  <p className="mt-1 font-heading text-sm font-semibold text-neutral-600">{m.role}</p>
                  <p className="mt-3 text-stone">{m.bio}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/contact/" className="btn btn-black">
              Talk to our team <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand light="Let's build the future" bold="together" />
    </>
  );
}
