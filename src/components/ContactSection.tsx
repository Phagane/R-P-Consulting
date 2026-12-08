import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./ui";

export function ContactSection({
  light = "Let's build the future",
  bold = "together",
}: {
  light?: string;
  bold?: string;
}) {
  const { email, phone, address, hours } = site.contact;
  const details = [
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    { icon: MapPin, label: "Office", value: address },
    { icon: Clock, label: "Hours", value: hours },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory pt-20 pb-12 sm:pt-24 sm:pb-16">
      <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Get in touch"
            light={light}
            bold={bold}
            intro={
              <p>
                Leave your details and a consultant will get back to you within one business day.
                No obligation, just practical advice.
              </p>
            }
          />
          <dl className="mt-10 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-heading text-sm font-semibold text-stone">{label}</dt>
                  <dd className="mt-0.5 text-neutral-900">
                    {href ? (
                      <a href={href} className="underline-offset-4 hover:text-neutral-600 hover:underline">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-lg border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.4)] sm:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
