import Image from "next/image";
import { Plus } from "lucide-react";
import { landing } from "@/content/landing";
import { eyebrow, h2, wrap } from "./styles";

/** "Who you'll work with". The portrait slot carries the monogram until real people are named. */
export function About() {
  const { about } = landing;
  return (
    <section id="about" className={`${wrap} flex scroll-mt-4 flex-wrap items-center gap-16 py-[6rem]`}>
      <div
        data-clip
        className="grid aspect-square flex-[1_1_20rem] place-items-center border border-[#d2c7b1] bg-[#e6ddcb]"
      >
        <Image
          src="/brand/monogram.png"
          alt="Dumont Publishing monogram"
          width={226}
          height={230}
          sizes="200px"
          className="h-auto w-[42%]"
        />
      </div>

      <div className="min-w-0 flex-[999_1_30rem]">
        <p data-fade className={`${eyebrow} text-wine`}>
          {about.label}
        </p>
        <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-5`}>
          {about.title}
        </h2>
        {about.paragraphs.map((paragraph, index) => (
          <p key={paragraph} data-fade data-delay={0.1 + index * 0.08} className="mb-4 text-prose last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

/** "Questions authors ask us", as native disclosure elements. */
export function Faq() {
  const { faq } = landing;
  return (
    <section id="faq" className="scroll-mt-4 border-t border-sand bg-snow">
      <div className="mx-auto max-w-[53.75rem] px-6 py-[6rem]">
        <p data-fade className={`${eyebrow} text-center text-wine`}>
          {faq.label}
        </p>
        <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-10 text-center`}>
          {faq.title}
        </h2>
        <div className="border-t border-sand">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-sand px-1 py-[1.35rem]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[clamp(1.35rem,0.6vw+1.2rem,1.5625rem)] font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-6 shrink-0 text-wine transition-transform duration-500 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 text-prose">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
