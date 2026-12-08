"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

type Props = {
  /** Still frame shown before the video loads, and instead of it for reduced motion. */
  poster: string;
  /** The video that scrolling plays. */
  video: string;
  /**
   * Set when the file has a keyframe every few frames (made for scrubbing), so any frame
   * can be shown instantly: the picture then follows the scroll exactly, frame by frame,
   * both ways. Leave off for ordinary files, which are played forwards to keep up instead.
   */
  seekable?: boolean;
  /** Hero text and buttons. */
  children: React.ReactNode;
};

/** Total height of the scroll track, as a multiple of the screen height. Higher plays the film slower. */
const TRACK_SCREENS = 2.6;
/** The hero text fades out over this first part of the scroll (0–1), so the film takes over. */
const TEXT_FADE_UNTIL = 0.25;
/**
 * How quickly the film follows the scrollbar (0–1 per frame). Lower glides more:
 * it smooths out jerky mouse wheels and trackpad bursts into one steady movement.
 */
const FOLLOW = 0.08;
/** The same for files made for scrubbing, which can follow more tightly. */
const FOLLOW_SEEKABLE = 0.2;
/** Playback speed limits while catching up with the scroll (ordinary files only). */
const MIN_RATE = 0.4;
const MAX_RATE = 2.5;
/** Speed per second of footage the picture is behind the scroll position. */
const CATCH_UP = 1.2;
/** Start playing once this far behind, stop once this close (seconds); the gap stops stutter. */
const START_AFTER = 0.12;
const STOP_WITHIN = 0.03;
/** Scrolling back up rewinds once the picture is this many seconds ahead (ordinary files only). */
const REWIND_AFTER = 0.35;
/** Seconds left off the end, so the last frame shown is a clean one. */
const END_MARGIN = 0.05;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Home hero where scrolling drives the video: the section is a few screens tall,
 * the picture stays pinned while you scroll through it, and the scroll position
 * moves the footage forwards and backwards. People who ask for reduced motion (and
 * anyone before the page's script loads) get a normal, still hero instead.
 */
export function ScrollVideoHero({ poster, video, seekable = false, children }: Props) {
  const track = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const section = track.current;
    const v = film.current;
    if (!enabled || !section || !v) return;

    let frame = 0;
    let running = false;
    // Scroll progress as the film shows it: glides after the real scroll position.
    let shown = -1;

    // A file made for scrubbing: show exactly the frame for this scroll position.
    // A new seek is only asked for once the last one has landed, so they never pile up,
    // and the next one goes out the moment it lands rather than at the next screen refresh.
    let wanted = 0;
    const seekTo = (target: number) => {
      wanted = target;
      if (!v.paused) v.pause();
      if (!v.seeking && Math.abs(v.currentTime - target) > 1 / 48) v.currentTime = target;
    };
    const onSeeked = () => {
      if (seekable && running && Math.abs(v.currentTime - wanted) > 1 / 48) v.currentTime = wanted;
    };
    v.addEventListener("seeked", onSeeked);

    // An ordinary file, where jumping to a frame is slow (up to a second in 4K): going
    // forwards the video really plays, a little faster the further behind it is, and stops
    // once it has caught up. The gap between START_AFTER and STOP_WITHIN, the gliding scroll
    // position, and only nudging the speed for real changes keep it from stuttering.
    // Scrolling back up rewinds by jumping.
    const playTo = (target: number) => {
      if (v.seeking) return;
      const behind = target - v.currentTime;
      const rate = Math.min(MAX_RATE, Math.max(MIN_RATE, behind * CATCH_UP));
      if (!v.paused) {
        if (behind < STOP_WITHIN) v.pause();
        else if (Math.abs(v.playbackRate - rate) > 0.2) v.playbackRate = rate;
      } else if (behind > START_AFTER) {
        v.playbackRate = rate;
        v.play().catch(() => {});
      } else if (behind < -REWIND_AFTER) {
        v.currentTime = target;
      }
    };

    const tick = () => {
      if (!running) {
        // Scrolled past: stop here so nothing keeps decoding off screen.
        frame = 0;
        v.pause();
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = scrollable > 0 ? clamp(-rect.top / scrollable) : 0;

      shown = shown < 0 ? p : shown + (p - shown) * (seekable ? FOLLOW_SEEKABLE : FOLLOW);
      if (Math.abs(p - shown) < 0.0005) shown = p;

      const length = Math.max(0, (v.duration || 0) - END_MARGIN);
      if (length) (seekable ? seekTo : playTo)(shown * length);

      // The text follows the scrollbar directly, so it never feels laggy.
      const t = clamp(p / TEXT_FADE_UNTIL);
      if (text.current) {
        text.current.style.opacity = String(1 - t);
        text.current.style.transform = `translateY(${-t * 40}px)`;
        // Keep faded-out buttons from catching clicks or keyboard focus.
        text.current.style.visibility = t >= 1 ? "hidden" : "visible";
      }
      if (cue.current) cue.current.style.opacity = String(1 - clamp(p / 0.06));

      frame = requestAnimationFrame(tick);
    };

    // Only animate while the hero is on screen.
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !frame) frame = requestAnimationFrame(tick);
      if (!running) v.pause();
    });
    io.observe(section);

    return () => {
      io.disconnect();
      v.removeEventListener("seeked", onSeeked);
      running = false;
      cancelAnimationFrame(frame);
      v.pause();
    };
  }, [enabled, video, seekable]);

  return (
    <section
      ref={track}
      aria-labelledby="page-title"
      className="relative bg-neutral-950 text-white"
      style={enabled ? { height: `${TRACK_SCREENS * 100}svh` } : undefined}
    >
      <div
        className={`isolate flex items-end overflow-hidden pt-36 pb-20 sm:pb-28 ${
          enabled ? "sticky top-0 h-svh" : "relative min-h-[92svh]"
        }`}
      >
        <Image src={poster} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        {enabled && (
          <video
            ref={film}
            src={video}
            aria-hidden="true"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-neutral-950/85 via-neutral-950/50 to-neutral-950/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-neutral-950/70 to-transparent" />

        <div ref={text} className="container-site will-change-transform">
          <div className="hero-rise max-w-3xl">{children}</div>
        </div>

        {enabled && (
          <div
            ref={cue}
            aria-hidden="true"
            className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-heading text-xs font-semibold tracking-[0.2em] text-white/80 uppercase"
          >
            Scroll
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </div>
        )}
      </div>
    </section>
  );
}
