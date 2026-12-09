import Image from "next/image";
import Link from "next/link";
import { Words } from "@/components/ui/Words";
import { landing } from "@/content/landing";
import { btnOutlineLight, btnPrimary, wrap } from "./styles";

export function Hero() {
  const { hero } = landing;

  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-[#fbf7ee]">
      <Image
        src="/home/hero-library.webp"
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[center_45%]"
      />
      {/* legibility: a flat wash on small screens, a left-to-right fade on wide ones */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/80 md:hidden" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(16,21,31,.9) 0%, rgba(16,21,31,.72) 50%, rgba(16,21,31,.15) 100%)",
        }}
      />

      <div className={`${wrap} py-[5.5rem] md:py-[8.5rem]`}>
        <div className="max-w-[47.5rem]">
          <p data-fade data-y="14" className="mb-5 text-[0.875rem] uppercase tracking-[0.18em] text-champagne">
            {hero.eyebrow}
          </p>

          <Words
            as="h1"
            text={hero.title}
            accent={hero.accent}
            accentClassName="italic"
            delay={0.1}
            className="mb-6 font-display text-[clamp(2.6rem,4.6vw+1rem,4.5rem)] font-medium leading-[1.04] text-[#fbf7ee]"
          />

          <p data-fade data-delay="0.5" className="mb-9 max-w-[36rem] text-[1.1875rem] leading-[1.6] text-[#e9e1d0] md:text-[1.3125rem]">
            {hero.text}
          </p>

          <div data-fade data-delay="0.65" className="mb-10 flex flex-wrap gap-4">
            <a href={hero.primary.href} className={btnPrimary}>
              {hero.primary.label}
            </a>
            <a href={hero.secondary.href} className={btnOutlineLight}>
              {hero.secondary.label}
            </a>
          </div>

          <ul data-fade data-delay="0.75" className="flex flex-wrap gap-x-7 gap-y-2 text-base text-[#d9d1c0]">
            {hero.checks.map((check) => (
              <li key={check}>✓ {check}</li>
            ))}
          </ul>

          <p data-fade data-delay="0.85" className="mt-7 text-[1.0625rem] text-[#d9d1c0]">
            {hero.note.text}{" "}
            <Link href={hero.note.link.href} className="text-champagne underline-offset-4 hover:underline">
              {hero.note.link.label}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The retailers strip directly under the hero. */
export function Distribution() {
  const { distribution } = landing;
  return (
    <div className="border-b border-sand bg-snow">
      <div className={`${wrap} flex flex-wrap items-center justify-center gap-x-10 gap-y-3.5 py-[1.6rem]`}>
        <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-wine">{distribution.label}</span>
        {distribution.outlets.map((outlet) => (
          <span key={outlet} className="font-display text-[1.375rem] text-ink">
            {outlet}
          </span>
        ))}
      </div>
    </div>
  );
}
