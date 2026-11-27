"use client";

import Image from "next/image";
import { usePropertyQuery } from "@/global/api/endpoints/propertyApi";
import { Parallax, Reveal, SplitLines } from "@/global/components/motion";
import { asset } from "@/global/lib/asset";
import { hotelHome } from "../_lib/hotelHome";

// The place: a full-bleed landscape that drifts behind the name of the location, with drive times
// in small capitals along the bottom; then the plan's note on the town and its two onward links.
export default function EraPlace() {
  const { data: p } = usePropertyQuery();
  const distances = (p?.distances ?? []).slice(0, 4);

  return (
    <section data-theme="dark" className="relative isolate flex min-h-[110svh] flex-col overflow-hidden text-bone">
      <Parallax speed={-0.15} className="absolute inset-x-0 -top-[10%] -z-10 h-[120%]">
        <Image src={asset("/images/resort/rooftop-sunset.jpg")} alt="The rooftop terraces of Serene Heights glowing at sunset above the Galiyat hills" fill sizes="100vw" className="object-cover object-[50%_45%]" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/35 to-ink/75" />

      <div className="container-page flex flex-1 flex-col items-center justify-center py-32 text-center">
        <Reveal>
          <p className="caps">The location</p>
        </Reveal>
        <h2 className="mt-6 text-[11vw] leading-[0.95] text-bone sm:text-[7vw] lg:text-[6.5rem]">
          <SplitLines lines={["Nathia Gali,", "The Galiyat"]} />
        </h2>
        <Reveal delay={200}>
          <p className="mt-8 font-display text-3xl text-bone sm:text-4xl">Khyber Pakhtunkhwa</p>
        </Reveal>
        <Reveal delay={300} className="mt-10 max-w-xl">
          <h3 className="caps">{hotelHome.place.t}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-bone/85 sm:text-base">{hotelHome.place.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {hotelHome.place.links.map((l) => (
              <a key={l.href} href={l.href} className="btn-outline-light">
                {l.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {distances.length > 0 && (
        <div className="container-page grid grid-cols-2 gap-6 border-t border-bone/20 py-8 sm:grid-cols-4">
          {distances.map((d) => (
            <div key={d.place}>
              <p className="caps text-bone/65">{d.place}</p>
              <p className="mt-2 font-display text-2xl leading-none">{d.drive ?? d.distance}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
