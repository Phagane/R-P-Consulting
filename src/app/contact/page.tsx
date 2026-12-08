import type { Metadata } from "next";
import { CalendarCheck, ClipboardList, MessagesSquare } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { SectionHeading } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with R & P Consulting to discuss your Microsoft 365, Dynamics 365, Power Platform, Azure or AI project. Free, no-obligation consultation.",
};

const next = [
  { icon: MessagesSquare, title: "We get in touch", body: "A consultant contacts you within one business day to understand your needs." },
  { icon: CalendarCheck, title: "Free consultation", body: "A no-obligation conversation about your goals, challenges and options." },
  { icon: ClipboardList, title: "Clear proposal", body: "You receive practical recommendations with scope, timeline and cost." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/contact-hero.jpg"
        light="Contact"
        bold="R & P Consulting"
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact Us" }]}
        lead={<p>Tell us about your project. We&apos;ll come back with practical advice, with no obligation.</p>}
      />

      <ContactSection light="Leave your details and" bold="we'll get back to you" />

      <section aria-labelledby="next-title" className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading id="next-title" light="What happens" bold="next?" align="center" />
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {next.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="rounded-lg border border-line p-8 text-center">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-neutral-900">
                  <span className="text-neutral-600">{i + 1}.</span> {title}
                </h3>
                <p className="mt-2 text-stone">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {site.contact.mapQuery && (
        <section aria-label="Office location map">
          <iframe
            title={`Map showing the ${site.name} office`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&output=embed`}
            className="block h-96 w-full border-0 grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      )}
    </>
  );
}
