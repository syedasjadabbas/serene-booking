import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax, Reveal, RevealWords, ScrollRise } from "@/global/components/motion";
import { asset } from "@/global/lib/asset";
import { ARCH_RISE, ARCH_TOP } from "./heroLayout";
import { hotelHome } from "../_lib/hotelHome";
import EraExpand from "./EraExpand";

const mark = asset("/brand/mark-cream.png");
const markStyle = {
  maskImage: `url(${mark})`,
  WebkitMaskImage: `url(${mark})`,
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
} as CSSProperties;

// The plan's "A hotel in the highlands" (app/_lib/hotelHome.ts), one paragraph per numbered row.
const REASONS = hotelHome.intro_.parts;

// The pale-sky arch that rises over the hero (widening as it scrolls in) with a line of text running along
// its curve, followed by the plan's "A hotel in the highlands" in three numbered rows.
export default function EraArch() {
  return (
    <ScrollRise rise={ARCH_RISE} span={1.4} className="relative z-10 text-ink" innerClassName="relative">
    <section style={{ marginTop: ARCH_TOP }}>
      <div className="pointer-events-none relative will-change-transform" style={{ transform: "scale(calc(0.6 + 0.4 * var(--rise, 1)))", transformOrigin: "50% 100%" }}>
        <svg viewBox="0 0 1000 420" className="block h-auto w-full" aria-hidden>
          <path d="M0 420 A500 420 0 0 1 1000 420 Z" fill="#B5CEDB" />
          <path id="arch-text" d="M90 420 A410 340 0 0 1 910 420" fill="none" />
          <text className="fill-ink font-display uppercase" style={{ fontSize: "30px", letterSpacing: "0.06em", fontWeight: 500 }}>
            <textPath href="#arch-text" startOffset="50%" textAnchor="middle">
              {hotelHome.intro_.heading}
            </textPath>
          </text>
        </svg>
      </div>

      <div className="-mt-px bg-sky pb-24 sm:pb-36">
        <h2 className="sr-only">{hotelHome.intro_.heading}</h2>
        <div className="container-page flex flex-col items-center text-center">
          <Reveal className="flex items-center gap-4 sm:gap-6">
            <span className="caps">Nathia Gali</span>
            <span aria-hidden className="block h-9 w-7 bg-ink" style={markStyle} />
            <span className="caps">The Galiyat</span>
          </Reveal>
          <span className="rule-v mt-6" aria-hidden />
          <p className="caps mt-6 max-w-[16rem] leading-relaxed">A mountain home — to return to, season after season</p>
        </div>

        {/* Pinned: a small photo that grows to fill the screen as you scroll */}
        <div className="mt-16 sm:mt-24">
          <EraExpand />
        </div>

        <ol className="container-page mt-24 space-y-28 sm:mt-32 sm:space-y-40">
          {REASONS.map((r, i) => (
            <li key={r.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={i % 2 ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}>
                <Parallax speed={0.05}>
                  <Reveal from="clip" className="relative aspect-[4/3.2] overflow-hidden bg-sky-dark">
                    <Image src={asset(r.image)} alt={r.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  </Reveal>
                </Parallax>
              </div>
              <div className={i % 2 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5 lg:col-start-8"}>
                <Reveal className="flex items-center gap-4">
                  <span className="font-display text-5xl leading-none">{i + 1}</span>
                  <span className="block h-px w-14 bg-ink/40" aria-hidden />
                </Reveal>
                <h3 className="mt-8 text-[2.1rem] sm:text-5xl">
                  <RevealWords text={r.title} />
                </h3>
                <Reveal delay={150}>
                  <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/75">{r.text}</p>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
        <div className="container-page mt-20 flex justify-center">
          <a href={hotelHome.intro_.link.href} className="btn-primary">
            {hotelHome.intro_.link.label}
          </a>
        </div>
      </div>
    </section>
    </ScrollRise>
  );
}
