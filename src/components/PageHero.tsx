import Image from "next/image";
import { Breadcrumbs, keepName, type Crumb } from "./ui";
import { HeroVideo, type HeroClip } from "./HeroVideo";

type Props = {
  image: string;
  /** Light first line, then a bold second line. */
  light: string;
  bold: string;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  /** "tall" for the home page; "default" for inner pages. */
  size?: "tall" | "default";
  /** Focal point of the photo, e.g. "center 30%". */
  position?: string;
  /** Optional background video clips that slowly cross-fade; `image` shows until they load. */
  videos?: HeroClip[];
};

/** Full-width photo (or video) hero with a dark overlay. */
export function PageHero({ image, light, bold, lead, crumbs, children, size = "default", position = "center", videos }: Props) {
  const video = Boolean(videos?.length);
  const tall = size === "tall";
  return (
    <section
      aria-labelledby="page-title"
      className={`relative isolate flex items-end overflow-hidden bg-neutral-950 text-white ${
        tall ? "min-h-[92svh] pt-36 pb-20 sm:pb-28" : "min-h-[30rem] pt-36 pb-16 sm:min-h-[34rem] sm:pb-20"
      }`}
    >
      {/* The photo is always there: on its own, or as the still frame under the video reel. */}
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      {videos && videos.length > 0 && <HeroVideo clips={videos} position={position} />}
      {/* Overlay: strong on the left for legible text, lighter on the right to let the photo show */}
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-r ${
          video
            ? "from-neutral-950/85 via-neutral-950/55 to-neutral-950/25"
            : "from-neutral-950/95 via-neutral-900/85 to-neutral-900/45"
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-neutral-950/70 to-transparent" />

      <div className="container-site">
        <div className="hero-rise max-w-3xl">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <h1
            id="page-title"
            className={`font-light ${tall ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}
          >
            {keepName(light)}
            <span className="block font-bold">{keepName(bold)}</span>
          </h1>
          <span className="rule mt-8 w-24" aria-hidden="true" />
          {lead && <div className="mt-7 max-w-2xl text-lg text-neutral-100 sm:text-xl">{lead}</div>}
          {children && <div className="mt-9 flex flex-col gap-4 sm:flex-row">{children}</div>}
        </div>
      </div>
    </section>
  );
}
