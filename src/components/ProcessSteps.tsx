import { processSteps } from "@/content/process";
import { SectionHeading } from "./ui";

export function ProcessSteps({ subject = "your project" }: { subject?: string }) {
  return (
    <section aria-labelledby="process-title" className="bg-ivory py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          light="Start your journey"
          bold="with R & P Consulting"
          align="center"
          intro={<p>A proven, six-step approach that takes {subject} from first conversation to lasting results.</p>}
        />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} className="relative bg-white p-8 sm:p-10">
              <span
                className="font-heading text-5xl font-light text-neutral-300"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold text-neutral-900">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 text-stone">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
