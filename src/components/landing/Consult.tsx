import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { landing } from "@/content/landing";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { SubmissionForm } from "./SubmissionForm";
import { h2, wrap } from "./styles";

/** The submission section: a photograph beside the manuscript form. */
export function Consult() {
  const { consult } = landing;
  return (
    <section id="consult" className="scroll-mt-4 border-t border-sand bg-parchment">
      <div className={`${wrap} flex flex-wrap items-stretch gap-14 py-[6rem]`}>
        <div data-clip className="relative min-h-[26rem] flex-[1_1_21rem] overflow-hidden rounded-[2px]">
          <Image
            src="/home/open-book.webp"
            alt={consult.imageAlt}
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            className="object-cover object-[center_45%]"
          />
        </div>
        <div className="min-w-0 flex-[999_1_32rem]">
          <h2 data-fade className={`${h2} mb-2`}>
            {consult.title}
          </h2>
          <p data-fade data-delay="0.05" className="mb-10 text-prose">
            {consult.text}
          </p>
          <div data-fade data-delay="0.1">
            <SubmissionForm />
          </div>
        </div>
      </div>
    </section>
  );
}

const footerLink = "text-[#ede6d6] no-underline transition-colors hover:text-champagne";

/** The footer from the homepage design, with links on to the rest of the site. */
export function LandingFooter() {
  const { footer } = landing;
  return (
    <footer className="bg-ink text-[0.9375rem] text-[#b9b2a3]">
      <div className={`${wrap} flex flex-wrap justify-between gap-10 pt-14 pb-10`}>
        <div className="flex-[1_1_20rem]">
          <Link href="/" aria-label="Dumont Publishing — home" className="inline-block">
            <Logo inverse className="h-12 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm">{site.positioning}</p>
        </div>

        <nav aria-label="Our services" className="flex-[1_1_16rem]">
          <h2 className="mb-3 font-display text-[1.375rem] text-[#fbf7ee]">Our Services</h2>
          <ul className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/${service.slug}/`} className={footerLink}>
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore" className="flex-[0_1_10rem]">
          <h2 className="mb-3 font-display text-[1.375rem] text-[#fbf7ee]">Explore</h2>
          <ul className="space-y-1.5">
            {footer.explore.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`${wrap} pb-10`}>© 2026 Dumont Publishing. All rights reserved.</div>
    </footer>
  );
}
