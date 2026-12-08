import { Plus } from "lucide-react";
import type { Faq } from "@/content/services";
import { SectionHeading } from "./ui";

/** Accessible FAQ accordion built on native <details>/<summary>. */
export function FaqList({ items, title = "Frequently asked questions" }: { items: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="faq-title" className="bg-white py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="faq-title" eyebrow="FAQ" light="Questions," bold="answered" intro={<p>{title}. Can&apos;t find what you&apos;re looking for? Get in touch and we&apos;ll be happy to help.</p>} />
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-semibold text-neutral-900 hover:text-neutral-700 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  className="h-5 w-5 shrink-0 text-neutral-900 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 pr-10 text-stone">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
