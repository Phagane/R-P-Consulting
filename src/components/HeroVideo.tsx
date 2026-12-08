"use client";

import { useEffect, useRef, useState } from "react";

/** Default playback speed. 0.5 plays footage at half speed for a calm, unhurried feel. */
const DEFAULT_RATE = 0.5;
/** Length of the dissolve between clips; keep in step with the `duration-[5000ms]` class below. */
const FADE_MS = 5000;

/**
 * A clip, optionally with a lighter file for phones and small tablets, and its own
 * speed (`rate: 1` plays it exactly as filmed).
 */
export type HeroClip = string | { src: string; small?: string; rate?: number };

/** Screens narrower than this get each clip's `small` file, when it has one. */
const SMALL_SCREEN_PX = 1024;

type Props = {
  /** Video clips, played in order and looped. */
  clips: HeroClip[];
  position?: string;
};

/**
 * Background video reel for a hero that reads as one continuous film: muted clips
 * play slowly and dissolve into each other, with no controls.
 *
 * The incoming clip fades in on top of the outgoing one, which stays fully visible
 * underneath until the dissolve is complete, so the picture never dims or flashes
 * between clips. Each clip hands over while it still has footage left, so it never
 * freezes or jumps. Only the clip on screen and the next one are downloaded, it
 * pauses while scrolled out of view, and people who ask for reduced motion see the
 * still poster image underneath instead.
 */
export function HeroVideo({ clips, position = "center" }: Props) {
  const wrapper = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [small, setSmall] = useState(false);
  const [playing, setPlaying] = useState(false);
  const sources = clips.map((c) => (typeof c === "string" ? c : small && c.small ? c.small : c.src));
  const rates = clips.map((c) => (typeof c === "string" ? DEFAULT_RATE : (c.rate ?? DEFAULT_RATE)));
  const ratesKey = rates.join(",");

  // Respect the reduced-motion setting, live, and pick file sizes for the screen.
  // Videos only render after this runs, so nothing downloads before the right file is chosen.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSmall(window.innerWidth < SMALL_SCREEN_PX);
    const sync = () => setEnabled(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause while the hero is off screen.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const list = videos.current;
    const current = list[active];
    if (!enabled || !visible || !current) {
      list.forEach((v) => v?.pause());
      return;
    }

    const single = clips.length === 1;
    current.loop = single;
    const rate = rates[active];
    current.defaultPlaybackRate = rate;
    current.playbackRate = rate;
    current
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});

    // Keep the outgoing clip moving underneath while the new one dissolves in.
    if (outgoing !== null) list[outgoing]?.play().catch(() => {});

    // Start downloading the next clip so it's ready when its turn comes.
    const next = list[(active + 1) % clips.length];
    if (next && next !== current && next.preload !== "auto") {
      next.preload = "auto";
      next.load();
    }

    // Hand over while this clip still has enough footage to cover the whole dissolve
    // (at the slowed speed), plus a margin: some stock clips fade to black in their last second.
    const footageForFade = (FADE_MS / 1000) * rate + 1.2;
    const onTime = () => {
      if (single || !current.duration) return;
      if (current.currentTime >= current.duration - footageForFade) {
        current.removeEventListener("timeupdate", onTime);
        setOutgoing(active);
        setActive((i) => (i + 1) % clips.length);
      }
    };
    current.addEventListener("timeupdate", onTime);

    // Once the dissolve is complete, stop the outgoing clip and rewind it for its next turn.
    const finish =
      outgoing !== null
        ? window.setTimeout(() => {
            const old = list[outgoing];
            if (old && old !== current) {
              old.pause();
              old.currentTime = 0;
            }
            setOutgoing(null);
          }, FADE_MS + 200)
        : 0;

    return () => {
      current.removeEventListener("timeupdate", onTime);
      window.clearTimeout(finish);
    };
    // `ratesKey` stands in for `rates`, which is a new array on every render.
  }, [active, outgoing, enabled, visible, clips.length, ratesKey]);

  return (
    <div ref={wrapper} aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
      {enabled &&
        sources.map((src, i) => {
          // The active clip sits on top and fades in; the outgoing one stays fully
          // visible underneath it; any other clip is hidden.
          // The very first clip waits until it is actually playing, then dissolves in
          // from the poster photo (a frame of the same footage) underneath.
          const layer =
            i === active
              ? `z-[2] transition-opacity duration-[5000ms] ease-in-out ${playing ? "opacity-100" : "opacity-0"}`
              : i === outgoing
                ? "z-[1] opacity-100"
                : "z-0 opacity-0";
          return (
            <video
              key={src}
              ref={(el) => {
                videos.current[i] = el;
              }}
              src={src}
              muted
              playsInline
              disablePictureInPicture
              preload={i === 0 ? "auto" : "none"}
              tabIndex={-1}
              className={`absolute inset-0 h-full w-full object-cover ${layer}`}
              style={{ objectPosition: position }}
            />
          );
        })}
    </div>
  );
}
