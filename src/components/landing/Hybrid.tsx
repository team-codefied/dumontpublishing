import Image from "next/image";
import Link from "next/link";
import { landing } from "@/content/landing";
import { btnOutlineDark, btnPrimary, eyebrow, h2, wrap } from "./styles";

/** "Why hybrid": the stacked-books photograph and the comparison table. */
export function Hybrid() {
  const { hybrid } = landing;

  return (
    <section id="hybrid" className={`${wrap} scroll-mt-4 py-[6rem]`}>
      <p data-fade className={`${eyebrow} text-center text-wine`}>
        {hybrid.label}
      </p>
      <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-4 text-center`}>
        {hybrid.title}
      </h2>
      <p data-fade data-delay="0.1" className="mx-auto mb-12 max-w-[42.5rem] text-center text-prose">
        {hybrid.text}
      </p>

      <div data-clip className="relative mb-10 aspect-[21/8] max-md:aspect-[16/9] overflow-hidden rounded-[2px]">
        <Image
          src="/home/stacked-books.webp"
          alt={hybrid.imageAlt}
          fill
          sizes="(min-width: 1200px) 1152px, 100vw"
          className="object-cover object-[center_60%]"
        />
      </div>

      <div data-fade className="overflow-x-auto border border-sand bg-snow">
        <table className="w-full min-w-[45rem] border-collapse text-left text-[1.0625rem]">
          <caption className="sr-only">Traditional, hybrid and self-publishing compared</caption>
          <thead>
            <tr className="border-b-2 border-ink">
              <td className="px-5 py-[1.1rem]" />
              {hybrid.columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-5 py-[1.1rem] ${
                    index === 1 ? "bg-[#f3e9e4] font-semibold text-wine" : "font-medium"
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hybrid.rows.map((row, rowIndex) => (
              <tr key={row[0]} className={rowIndex < hybrid.rows.length - 1 ? "border-b border-[#e5ddcc]" : ""}>
                <th scope="row" className="px-5 py-4 font-normal text-muted">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, cellIndex) => (
                  <td key={`${row[0]}-${cellIndex}`} className={`px-5 py-4 ${cellIndex === 1 ? "bg-[#fbf4f0]" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** "Choose your path": the two ways to publish, and the services shared by both. */
export function Paths() {
  const { paths } = landing;

  return (
    <section id="services" className="border-y border-sand bg-snow">
      <div className={`${wrap} py-[5.5rem]`}>
        <p data-fade className={`${eyebrow} text-center text-wine`}>
          {paths.label}
        </p>
        <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-12 text-center`}>
          {paths.title}
        </h2>

        <div className="mb-[5.5rem] grid gap-8 lg:grid-cols-2">
          <article data-fade data-y="40" className="flex flex-col rounded-[2px] bg-ink p-10 text-[#ede6d6] md:p-11">
            <p className="text-[0.8125rem] uppercase tracking-[0.18em] text-champagne">{paths.hybrid.eyebrow}</p>
            <h3 className="mt-2.5 mb-3 font-display text-[2.375rem] font-medium text-[#fbf7ee]">
              {paths.hybrid.title}
            </h3>
            <p className="mb-5 text-[#d9d1c0]">{paths.hybrid.text}</p>
            <ul className="mb-8 flex flex-col gap-2 text-[1.0625rem]">
              {paths.hybrid.points.map((point) => (
                <li key={point}>✓ {point}</li>
              ))}
            </ul>
            <a href={paths.hybrid.cta.href} className={`${btnPrimary} mt-auto self-start !px-[1.6rem] !py-3.5 !text-[1.0625rem]`}>
              {paths.hybrid.cta.label}
            </a>
          </article>

          <article data-fade data-y="40" data-delay="0.1" className="flex flex-col rounded-[2px] border border-sand bg-cream p-10 md:p-11">
            <p className="text-[0.8125rem] uppercase tracking-[0.18em] text-wine">{paths.self.eyebrow}</p>
            <h3 className="mt-2.5 mb-3 font-display text-[2.375rem] font-medium">{paths.self.title}</h3>
            <p className="mb-5 text-prose">{paths.self.text}</p>
            <ul className="mb-8 flex flex-col gap-2 text-[1.0625rem]">
              {paths.self.points.map((point) => (
                <li key={point}>✓ {point}</li>
              ))}
            </ul>
            <Link href={paths.self.cta.href} className={`${btnOutlineDark} mt-auto self-start`}>
              {paths.self.cta.label}
            </Link>
          </article>
        </div>

        <h3 data-fade className="mb-9 text-center font-display text-[clamp(1.7rem,1.2vw+1.3rem,2.125rem)] font-medium">
          {paths.servicesTitle}
        </h3>
        <ul className="grid gap-px border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-3">
          {paths.services.map((service) => (
            <li key={service.title} className="bg-snow">
              <Link
                href={service.href}
                className="group flex h-full flex-col px-8 py-9 no-underline transition-colors duration-300 hover:bg-[#fbf4f0]"
              >
                <span className="mb-2 font-display text-[1.75rem] font-semibold leading-tight text-ink">
                  {service.title}
                </span>
                <span className="mb-[1.1rem] text-prose">{service.text}</span>
                <span className="mt-auto text-base text-wine">
                  Learn more{" "}
                  <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The photographic quotation band. */
export function QuoteBand() {
  const { band } = landing;
  return (
    <section className="relative isolate overflow-hidden px-6 py-[7.5rem] text-center text-[#fbf7ee]">
      <Image
        src="/home/band-library.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_55%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(20,26,38,.7)]" />
      <p
        data-fade
        data-y="30"
        className="mx-auto mb-5 max-w-[53.75rem] font-display text-[clamp(1.9rem,2.2vw+1.2rem,2.625rem)] italic leading-[1.25] text-balance"
      >
        {band.quote}
      </p>
      <p data-fade data-delay="0.15" className="text-[0.875rem] uppercase tracking-[0.18em] text-champagne">
        {band.credit}
      </p>
    </section>
  );
}
