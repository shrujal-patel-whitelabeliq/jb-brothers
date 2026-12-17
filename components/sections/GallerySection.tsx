"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import AnimatedHeading from "@/components/animations/AnimatedHeading";

/**
 * "The Gallery" — the company video from the live site's home page
 * (https://www.steamsterilizer.in/wp-content/uploads/2018/02/jb_brothers.mp4),
 * self-hosted in /public/videos together with a poster frame cropped from it.
 */
const VIDEO_SRC = "/videos/jb_brothers.mp4";
const POSTER_SRC = "/videos/jb_brothers-poster.jpg";

const MONO = "var(--font-mono, ui-monospace, monospace)";

function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-[3] h-6 w-6 sm:h-8 sm:w-8 ${className}`}
      style={{ borderColor: "var(--color-hero)" }}
    />
  );
}

export default function GallerySection() {
  const root = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  /* ---------- player behaviour ---------- */
  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  }, []);

  const seekFromPointer = useCallback((clientX: number) => {
    const v = videoRef.current;
    const bar = barRef.current;
    if (!v || !bar || !Number.isFinite(v.duration)) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
  }, []);

  const toggleFullscreen = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frame.requestFullscreen?.();
  }, []);

  // Metadata can finish loading before hydration, in which case onLoadedMetadata never fires.
  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 1 && Number.isFinite(v.duration)) setDuration(v.duration);
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /* ---------- GSAP ---------- */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const frame = el.querySelector("[data-frame]");
      const media = el.querySelector("[data-media]");
      const ghost = el.querySelector("[data-ghost]");
      const fades = el.querySelectorAll("[data-fade]");
      const rings = el.querySelectorAll("[data-ring]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(fades, { opacity: 1, y: 0 });
        return;
      }

      // Frame opens up like a shutter, the picture settles in behind it.
      gsap
        .timeline({ scrollTrigger: { trigger: frame, start: "top 82%", once: true } })
        .fromTo(
          frame,
          { clipPath: "inset(14% 10% 14% 10%)", opacity: 0.4 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.3, ease: "power4.out" }
        )
        .fromTo(media, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0)
        .fromTo(
          fades,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
          "-=0.9"
        );

      // Oversized word drifts sideways behind the video as the page scrolls.
      if (ghost) {
        gsap.fromTo(
          ghost,
          { xPercent: 8 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          }
        );
      }

      // Pulsing rings around the play button.
      rings.forEach((ring, i) => {
        gsap.fromTo(
          ring,
          { scale: 1, opacity: 0.55 },
          { scale: 1.9, opacity: 0, duration: 2.2, ease: "power2.out", repeat: -1, delay: i * 1.1 }
        );
      });
    },
    { scope: root }
  );

  // Hide the big play overlay once playback has begun; bring it back on pause/end.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const cover = el.querySelector("[data-cover]");
      const poster = el.querySelector("[data-poster]");
      if (!cover || !poster) return;
      const show = !started || !playing;
      gsap.to(cover, {
        opacity: show ? 1 : 0,
        duration: 0.4,
        ease: "power2.out",
        pointerEvents: show ? "auto" : "none",
      });
      gsap.to(poster, { opacity: started ? 0 : 1, duration: 0.5, ease: "power2.out" });
    },
    { scope: root, dependencies: [started, playing] }
  );

  const progress = duration > 0 ? time / duration : 0;

  return (
    <section
      ref={root}
      id="gallery"
      className="relative overflow-hidden"
      style={{
        background: "var(--base)",
        color: "#fff",
        padding: "var(--space-section) var(--gutter)",
      }}
    >
      {/* amber glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 62%, rgba(239,168,49,0.16) 0%, rgba(239,168,49,0) 70%)",
        }}
      />

      {/* drifting ghost word */}
      <div
        aria-hidden="true"
        data-ghost
        className="pointer-events-none absolute left-0 top-[34%] select-none whitespace-nowrap font-bold leading-none"
        style={{
          fontSize: "clamp(8rem, 4rem + 22vw, 24rem)",
          letterSpacing: "-0.05em",
          color: "rgba(255,255,255,0.035)",
        }}
      >
        JB Brothers · Gallery · JB Brothers
      </div>

      <div className="relative mx-auto max-w-[1240px]">
        {/* header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6 sm:mb-14">
          <div>
            <p
              data-fade
              className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]"
              style={{ fontFamily: MONO, color: "var(--color-hero)" }}
            >
              <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
              Company video
            </p>
            <AnimatedHeading
              as="h2"
              style={{
                fontSize: "var(--text-display)",
                lineHeight: 0.95,
                fontWeight: 700,
                letterSpacing: "-0.04em",
              }}
            >
              The Gallery
            </AnimatedHeading>
          </div>
          <p
            data-fade
            className="max-w-sm text-[1rem] leading-relaxed"
            style={{ color: "rgba(255,255,255,0.72)" }}
          >
            Step onto the floor and see how JB Brothers works with spices, powders and process equipment.
          </p>
        </div>

        {/* video frame */}
        <div className="relative">
          <Corner className="-left-2 -top-2 border-l-2 border-t-2 sm:-left-3 sm:-top-3" />
          <Corner className="-right-2 -top-2 border-r-2 border-t-2 sm:-right-3 sm:-top-3" />
          <Corner className="-bottom-2 -left-2 border-b-2 border-l-2 sm:-bottom-3 sm:-left-3" />
          <Corner className="-bottom-2 -right-2 border-b-2 border-r-2 sm:-bottom-3 sm:-right-3" />

          <div
            ref={frameRef}
            data-frame
            className="group relative w-full overflow-hidden bg-black"
            style={{ aspectRatio: fullscreen ? undefined : "16 / 9", height: fullscreen ? "100%" : undefined }}
          >
            <div data-media className="absolute inset-0">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                preload="metadata"
                playsInline
                aria-label="JB Brothers company video"
                className={`absolute inset-0 h-full w-full ${fullscreen ? "object-contain" : "object-cover"}`}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onPlay={() => {
                  setStarted(true);
                  setPlaying(true);
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                onClick={toggle}
              />
              {/* poster sits above the video until first play (avoids a black first frame) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-poster
                src={POSTER_SRC}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,20,20,0.35) 0%, rgba(20,20,20,0) 30%, rgba(20,20,20,0) 55%, rgba(20,20,20,0.75) 100%)",
              }}
            />

            {/* big play cover */}
            <div data-cover className="absolute inset-0 z-[2] flex items-center justify-center">
              <button
                type="button"
                onClick={toggle}
                aria-label={started ? "Resume video" : "Play video"}
                className="absolute inset-0 cursor-pointer"
              />
              <span className="pointer-events-none relative flex h-20 w-20 items-center justify-center sm:h-28 sm:w-28">
                <span data-ring aria-hidden="true" className="absolute inset-0 rounded-full border-2" style={{ borderColor: "var(--color-hero)" }} />
                <span data-ring aria-hidden="true" className="absolute inset-0 rounded-full border-2" style={{ borderColor: "var(--color-hero)" }} />
                <span
                  className="relative flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                  style={{ background: "var(--color-hero)", color: "var(--color-hero-ink)" }}
                >
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                  </svg>
                </span>
              </span>
            </div>

            {/* controls */}
            <div
              className={`absolute inset-x-0 bottom-0 z-[4] flex items-center gap-3 px-3 pb-3 pt-10 transition-opacity duration-300 sm:gap-4 sm:px-5 sm:pb-4 ${
                started ? "opacity-100" : "opacity-0 pointer-events-none"
              } ${playing ? "sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100" : ""}`}
              style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.7), rgba(0,0,0,0))" }}
            >
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause video" : "Play video"}
                className="flex h-9 w-9 flex-none items-center justify-center text-white transition-colors hover:text-[#EFA831]"
              >
                {playing ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="4.5" width="4" height="15" />
                    <rect x="14" y="4.5" width="4" height="15" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                  </svg>
                )}
              </button>

              <span className="w-[3.2rem] flex-none text-xs tabular-nums text-white/80" style={{ fontFamily: MONO }}>
                {formatTime(time)}
              </span>

              <div
                ref={barRef}
                role="slider"
                tabIndex={0}
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(time)}
                className="relative h-6 flex-1 cursor-pointer touch-none"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  seekFromPointer(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) seekFromPointer(e.clientX);
                }}
                onKeyDown={(e) => {
                  const v = videoRef.current;
                  if (!v) return;
                  if (e.key === "ArrowRight") v.currentTime = Math.min(v.duration, v.currentTime + 5);
                  if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
                }}
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white/25" />
                <span
                  className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2"
                  style={{ width: `${progress * 100}%`, background: "var(--color-hero)" }}
                />
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ left: `${progress * 100}%`, background: "var(--color-hero)" }}
                />
              </div>

              <span className="hidden w-[3.2rem] flex-none text-xs tabular-nums text-white/60 sm:block" style={{ fontFamily: MONO }}>
                {formatTime(duration)}
              </span>

              <button
                type="button"
                onClick={() => {
                  const v = videoRef.current;
                  if (v) v.muted = !v.muted;
                }}
                aria-label={muted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 flex-none items-center justify-center text-white transition-colors hover:text-[#EFA831]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                  {muted ? (
                    <path d="m16 9 5 6M21 9l-5 6" />
                  ) : (
                    <>
                      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                    </>
                  )}
                </svg>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? "Exit full screen" : "Full screen"}
                className="flex h-9 w-9 flex-none items-center justify-center text-white transition-colors hover:text-[#EFA831]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* caption row */}
        <div
          data-fade
          className="mt-6 flex items-center justify-between gap-4 text-[0.78rem] uppercase tracking-[0.16em]"
          style={{ fontFamily: MONO, color: "rgba(255,255,255,0.55)" }}
        >
          <span>JB Brothers · Ahmedabad</span>
          <span>{duration > 0 ? `${formatTime(duration)} min` : "Video"}</span>
        </div>
      </div>
    </section>
  );
}
