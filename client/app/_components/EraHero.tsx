"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { hotelHome } from "../_lib/hotelHome";
import SearchBar from "@/global/components/SearchBar";
import { Parallax } from "@/global/components/motion";
import { asset } from "@/global/lib/asset";
import { cn } from "@/global/lib/cn";
import type { Stay } from "@/global/api/types";
import { ARCH_RISE, HERO_H, INTRO_H, PHOTO_H, SCENE_H } from "./heroLayout";

// Each season: the photo, and the colour its sky fades to at the top edge (sampled from the image), so the
// painted sky above it blends in without a seam.
const SEASONS = {
  summer: { src: "/images/resort/hero-tower-mist.jpg", alt: "Serene Heights tower rising above green pines and mist in summer", position: "40% 0%", horizon: "#e9ecf3" },
  winter: { src: "/images/resort/aerial-snow-resort.jpg", alt: "Serene Heights and its slope above snow-covered pines in winter", position: "50% 0%", horizon: "#dbe2dd" },
} as const;
type Season = keyof typeof SEASONS;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The tall hero picture: a painted mountain sky (blue at the top, fading to the photo's own horizon colour)
 * with the photo feathered into it below, so it reads as one long image. Drawn at full scene height; callers
 * show a window of it (the first screen inside the pinned stage, the rest below it), which line up exactly.
 */
function Scene({ season, offset = "0px", priority = false }: { season: Season; offset?: string; priority?: boolean }) {
  return (
    <div className="absolute inset-x-0" style={{ top: `calc(-1 * ${offset})`, height: SCENE_H }}>
      {(Object.keys(SEASONS) as Season[]).map((key) => (
        <div
          key={key}
          className={cn("absolute inset-0 transition-opacity duration-[1400ms] ease-out", season === key ? "opacity-100" : "opacity-0")}
          style={{ background: `linear-gradient(to bottom, #2c4c66 0%, #5f86a2 22%, #a9c2d3 38%, ${SEASONS[key].horizon} 52%, ${SEASONS[key].horizon} 100%)` }}
          aria-hidden={season !== key}
        >
          <div
            className="absolute inset-x-0 bottom-0"
            style={{
              height: `calc(${PHOTO_H} + ${ARCH_RISE}svh)`,
              maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 22%)",
            }}
          >
            <Image
              src={asset(SEASONS[key].src)}
              alt={priority ? SEASONS[key].alt : ""}
              fill
              priority={priority && key === "summer"}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: SEASONS[key].position }}
            />
          </div>
        </div>
      ))}
      {/* A light veil at the top keeps the name crisp */}
      <div className="absolute inset-x-0 top-0 h-[60svh] bg-gradient-to-b from-ink/25 to-transparent" />
    </div>
  );
}

// Full-screen opening: the name set huge in the condensed serif, an "in summer / in winter" switch that
// cross-fades the scene between seasons, and the booking search.
//
// Opening, as on the reference site: the page starts on a plain deep pine screen. Scrolling opens an arch
// "window" onto the hero from nothing at the bottom centre until it fills the screen, while the first
// hero screen stays pinned underneath; then the page carries on. The picture is taller than the screen: a
// deep mountain sky behind the name first, then the tower comes up from below, and the sky arch rises over
// its lower part. The page wraps <EraHero> and <EraArch> in one container.
export default function EraHero({ initial }: { initial: Stay | null }) {
  const [season, setSeason] = useState<Season>("summer");
  const runwayRef = useRef<HTMLDivElement>(null);
  const holeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Scroll-linked opening: 0 = splash, 1 = fully open. Eased in rAF; transforms and opacity only.
  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (overlayRef.current) overlayRef.current.style.display = "none";
      return;
    }
    let raf = 0;
    let current = -1;
    const apply = (p: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const hole = holeRef.current;
      if (hole) {
        // Size the window directly (scaling would shrink the pine "shadow" around it too): from nothing to an
        // arch whose shoulders clear the screen corners. Base shape: min(34vw, 560px) wide, 66% of the height.
        const w0 = Math.max(230, Math.min(vw * 0.34, 560));
        const h0 = vh * 0.66;
        const need = Math.max(vw / w0, (vh + w0 / 2) / h0) * 1.15;
        const e = p * p * (3 - 2 * p); // smoothstep
        const k = need * e;
        hole.style.width = `${(w0 * k).toFixed(1)}px`;
        hole.style.height = `${(h0 * k).toFixed(1)}px`;
      }
      if (overlayRef.current) overlayRef.current.style.visibility = p >= 0.999 ? "hidden" : "visible";
      // Site chrome during the splash: the badge starts centred and glides to its corner; the links fade in.
      const root = document.documentElement;
      root.style.setProperty("--intro-logo", clamp(p / 0.5).toFixed(4));
      const nav = clamp((p - 0.35) / 0.35);
      root.style.setProperty("--intro-nav", nav.toFixed(4));
      root.dataset.introNav = nav > 0.5 ? "on" : "off";
      if (contentRef.current) {
        const o = clamp((p - 0.55) / 0.4);
        contentRef.current.style.opacity = o.toFixed(3);
        contentRef.current.style.transform = `translate3d(0, ${((1 - o) * 30).toFixed(1)}px, 0)`;
        contentRef.current.style.pointerEvents = o > 0.6 ? "auto" : "none";
      }
    };
    const target = () => clamp(window.scrollY / Math.max(1, runway.offsetHeight - window.innerHeight));
    const tick = () => {
      const t = target();
      current = current < 0 ? t : current + (t - current) * 0.2;
      if (Math.abs(t - current) < 0.0006) current = t;
      apply(current);
      raf = current === t ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      const root = document.documentElement;
      root.style.removeProperty("--intro-logo");
      root.style.removeProperty("--intro-nav");
      delete root.dataset.introNav;
    };
  }, []);

  return (
    <>
      {/* Server-rendered start state for the site chrome (badge centred, links hidden) so there's no jump on load;
          it goes away with the home page. Reduced motion keeps the normal chrome. */}
      <style>{`:root{--intro-logo:0;--intro-nav:0}@media (prefers-reduced-motion: reduce){:root{--intro-logo:1!important;--intro-nav:1!important}}`}</style>
      {/* Opening runway: the first hero screen stays pinned while the splash opens over it */}
      <div ref={runwayRef} className="intro-runway relative" style={{ height: `calc(${HERO_H} + ${INTRO_H})` }}>
        <div data-theme="dark" className="sticky top-0 overflow-hidden" style={{ height: HERO_H }}>
          <Scene season={season} priority />

          {/* Headline, season switch and search over the top of the photo */}
          <section ref={contentRef} className="intro-content relative flex h-full flex-col items-center px-4 pb-6 pt-[14vh] text-center text-bone sm:pb-8 sm:pt-[10vh]" style={{ opacity: 0 }}>
            <Parallax speed={0.25} className="relative">
              {/* Classic Roman capitals, widely spaced: the grand-hotel signature. One line on wide screens,
                  two on phones, with a small line beneath. */}
              <h1 className="text-[13vw] font-normal leading-[1.05] tracking-[0.08em] text-bone sm:text-[min(4.8vw,6.4rem)]">
                <span className="block overflow-hidden pb-[0.06em] sm:inline-block">
                  <span className="line-rise block" style={{ animationDelay: "150ms" }}>Serene</span>
                </span>
                <span className="hidden sm:inline"> </span>
                <span className="block overflow-hidden pb-[0.06em] sm:inline-block">
                  <span className="line-rise block" style={{ animationDelay: "290ms" }}>Heights</span>
                </span>
                <span className="sr-only"> Nathia Gali</span>
              </h1>
              <p className="caps fade-up mt-5 tracking-[0.32em] text-bone/90" style={{ animationDelay: "500ms" }}>
                Nathia Gali · 7,906 ft
              </p>
            </Parallax>

            {/* The plan's opening: its line about the hotel and its three buttons. The hero has a fixed height, so
                on phones the text is smaller and the buttons compact, leaving room for the season switch and search. */}
            <p className="fade-up mx-auto mt-3 max-w-xl text-[13px] leading-snug text-bone/90 sm:mt-5 sm:text-base sm:leading-relaxed" style={{ animationDelay: "650ms" }}>
              {hotelHome.intro}
            </p>
            <div className="fade-up mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:mt-5 sm:gap-3" style={{ animationDelay: "750ms" }}>
              {hotelHome.actions.map((a, i) =>
                a.own ? (
                  <Link key={a.label} href={a.href} className={cn(i === 0 ? "btn-gold" : "btn-outline-light", "max-sm:px-3 max-sm:py-2 max-sm:text-[9.5px] max-sm:tracking-[0.14em]")}>
                    {a.label}
                  </Link>
                ) : (
                  <a key={a.label} href={a.href} className={cn(i === 0 ? "btn-gold" : "btn-outline-light", "max-sm:px-3 max-sm:py-2 max-sm:text-[9.5px] max-sm:tracking-[0.14em]")}>
                    {a.label}
                  </a>
                ),
              )}
            </div>

            <div className="mt-[4vh] flex w-full max-w-6xl items-center justify-center gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr]">
              <p className="hidden text-left font-display text-[1.6rem] leading-none sm:block">A home</p>
              <div role="radiogroup" aria-label="Season" className="flex items-center gap-2 sm:gap-3">
                {(Object.keys(SEASONS) as Season[]).map((key, i) => (
                  <span key={key} className="flex items-center gap-2 sm:gap-3">
                    {i === 1 && <span className="block h-px w-8 bg-bone/50 sm:w-16" aria-hidden />}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={season === key}
                      onClick={() => setSeason(key)}
                      className={cn("caps tap transition", season === key ? "text-bone" : "text-bone/45 hover:text-bone/80")}
                    >
                      In {key}
                    </button>
                  </span>
                ))}
              </div>
              <p className="hidden text-right font-display text-[1.6rem] leading-none sm:block">Above the clouds</p>
            </div>

            <div className="mt-auto w-full max-w-4xl text-left">
              <SearchBar variant="hero" submitLabel="Check availability" initial={initial} />
            </div>
          </section>

          {/* Splash: plain pine; an arch-shaped window grows out of it as you scroll */}
          <div ref={overlayRef} className="intro-overlay pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div
              ref={holeRef}
              className="absolute bottom-0 left-1/2 h-0 w-0 -translate-x-1/2 rounded-t-[999px]"
              style={{ boxShadow: "0 0 0 300vmax #0f241e" } as CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* The rest of the tall picture, continuing exactly below the pinned first screen */}
      <div data-theme="dark" className="relative overflow-hidden" style={{ height: `calc(${SCENE_H} - ${HERO_H})` }}>
        <Scene season={season} offset={HERO_H} />
      </div>
    </>
  );
}
