"use client";

// The hotel home's sections after the opening, as the client's Hotel home board orders them, in this site's
// editorial style: Apartments, Time at the hotel, (Nathia Gali is EraPlace), Where Serene Heights takes guests,
// Why book with the hotel directly, Own a unit on the same site and Guest questions.
// Group-site pages are plain <a> links; this app's own pages (flagged `own`) use next/link.

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Parallax, Reveal, RevealWords } from "@/global/components/motion";
import { asset } from "@/global/lib/asset";
import { cn } from "@/global/lib/cn";
import { hotelHome, type HomeLink } from "../_lib/hotelHome";

function Go({ link, className }: { link: HomeLink; className: string }) {
  if (link.own)
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    );
  const external = /^https?:/.test(link.href);
  return (
    <a href={link.href} className={className} {...(external && { target: "_blank", rel: "noreferrer" })}>
      {link.label}
    </a>
  );
}

function Label({ children }: { children: string }) {
  return (
    <Reveal className="flex items-center gap-4">
      <span className="caps">{children}</span>
      <span className="block h-px w-16 bg-current opacity-30" aria-hidden />
    </Reveal>
  );
}

export function Apartments() {
  const a = hotelHome.apartments;
  return (
    <section aria-labelledby="apartments-heading" className="bg-bone py-28 sm:py-36">
      <div className="container-page">
        <Label>Accommodation</Label>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="apartments-heading" className="max-w-3xl text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
            <RevealWords text={a.heading} />
          </h2>
          <Reveal delay={150}>
            <p className="max-w-sm text-[15px] leading-relaxed text-ink/70">{a.body}</p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {a.cards.map((c, i) => (
            <li key={c.href}>
              <Reveal delay={i * 120}>
                <a href={c.href} className="group block">
                  <div className="zoom-img relative aspect-[4/5] overflow-hidden bg-sky-light">
                    <Image src={asset(c.image)} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl leading-none transition group-hover:text-pine">{c.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{c.d}</p>
                  <span className="caps mt-4 inline-block underline-offset-4 group-hover:underline">View apartment</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14">
          <Go link={a.link} className="btn-primary" />
        </Reveal>
      </div>
    </section>
  );
}

export function TimeAtHotel() {
  const t = hotelHome.time;
  return (
    <section data-theme="dark" aria-labelledby="time-heading" className="bg-pine py-28 text-bone sm:py-36">
      <div className="container-page">
        <Label>The resort</Label>
        <h2 id="time-heading" className="mt-8 text-[2.1rem] text-bone sm:text-5xl lg:text-[3.6rem]">
          <RevealWords text={t.heading} />
        </h2>
        <ol className="mt-16 space-y-20 sm:space-y-28">
          {t.items.map((it, i) => (
            <li key={it.t} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={i % 2 ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}>
                <Parallax speed={0.05}>
                  <Reveal from="clip" className="relative aspect-[4/3] overflow-hidden">
                    <Image src={asset(it.image)} alt={it.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  </Reveal>
                </Parallax>
              </div>
              <div className={i % 2 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5 lg:col-start-8"}>
                <Reveal className="flex items-center gap-4">
                  <span className="font-display text-5xl leading-none text-sky">{i + 1}</span>
                  <span className="block h-px w-14 bg-bone/40" aria-hidden />
                </Reveal>
                <h3 className="mt-8 text-[2rem] text-bone sm:text-[2.6rem]">
                  <RevealWords text={it.t} />
                </h3>
                <Reveal delay={150}>
                  <p className="mt-5 max-w-md text-[15px] leading-relaxed text-bone/75">{it.d}</p>
                  <a href={it.href} className="btn-outline-light mt-7">
                    {it.cta}
                  </a>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A wide statement band with one link: Where Serene Heights takes guests, and Own a unit on the same site. */
export function Band({ which }: { which: "destinations" | "own" }) {
  const b = hotelHome[which];
  const dark = which === "own";
  return (
    <section
      data-theme={dark ? "dark" : undefined}
      aria-labelledby={`${which}-heading`}
      className={cn("py-24 sm:py-28", dark ? "bg-ink text-bone" : "bg-sky text-ink")}
    >
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id={`${which}-heading`} className={cn("text-[2.1rem] leading-[1.08] sm:text-5xl", dark && "text-bone")}>
            <RevealWords text={b.heading} />
          </h2>
          <Reveal delay={150}>
            <p className={cn("mt-6 max-w-xl text-[15px] leading-relaxed", dark ? "text-bone/70" : "text-ink/70")}>{b.body}</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-4 lg:text-right">
          <Go link={b.link} className={dark ? "btn-gold" : "btn-primary"} />
        </Reveal>
      </div>
    </section>
  );
}

export function Direct() {
  const d = hotelHome.direct;
  return (
    <section aria-labelledby="direct-heading" className="bg-bone py-28 sm:py-36">
      <div className="container-page">
        <Label>Reservations</Label>
        <h2 id="direct-heading" className="mt-8 max-w-4xl text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
          <RevealWords text={d.heading} />
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-3">
          {d.cards.map((c, i) => (
            <li key={c.t} className="bg-bone p-8 sm:p-10">
              <span className="font-display text-5xl leading-none text-pine">{i + 1}</span>
              <h3 className="mt-8 font-display text-[1.9rem] leading-tight">{c.t}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{c.d}</p>
            </li>
          ))}
        </ol>
        <Reveal className="mt-12 flex flex-wrap gap-3">
          {d.links.map((l, i) => (
            <Go key={l.label} link={l} className={i === 0 ? "btn-primary" : "btn-secondary"} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function GuestQuestions() {
  const q = hotelHome.questions;
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="questions-heading" className="bg-bone pb-28 pt-24 sm:pb-36 sm:pt-28">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label>Before you come</Label>
          <h2 id="questions-heading" className="mt-8 text-[2.1rem] sm:text-5xl">
            <RevealWords text={q.heading} />
          </h2>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-ink/15">
            {q.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-2xl leading-tight sm:text-[1.75rem]"
                    >
                      {it.q}
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/20">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>
                  {isOpen && <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-ink/75">{it.a}</p>}
                </li>
              );
            })}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Go link={q.link} className="btn-primary" />
          </div>
          <nav aria-label="See also" className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-6">
            <span className="caps text-ink/55">See also</span>
            {hotelHome.seeAlso.map((l) => (
              <a key={l.href} href={l.href} className="link-serif text-lg">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
