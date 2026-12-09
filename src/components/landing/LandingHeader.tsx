"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { landing } from "@/content/landing";
import { btnPrimary } from "./styles";

/** The announcement bar and header from the homepage design. */
export function LandingHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass = "text-[1.0625rem] text-ink no-underline transition-colors hover:text-wine";

  return (
    <>
      <p className="bg-ink px-6 py-2.5 text-center text-[0.875rem] uppercase tracking-[0.08em] text-[#ede6d6]">
        {landing.announcement}
      </p>

      <header className="border-b border-sand">
        <div className="mx-auto flex max-w-[75rem] items-center justify-between gap-4 px-6 py-[1.35rem]">
          <Link href="/" aria-label="Dumont Publishing — home" onClick={close} className="shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Dumont Publishing"
              width={816}
              height={297}
              sizes="160px"
              priority
              className="h-11 w-auto"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {landing.nav.map((item) =>
              item.href.startsWith("#") ? (
                <a key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              ),
            )}
            <a
              href={landing.navCta.href}
              className="rounded-[2px] bg-wine px-[1.35rem] py-[0.7rem] text-[1.0625rem] text-[#fbf7ee] no-underline transition-colors duration-300 hover:bg-wine-deep"
            >
              {landing.navCta.label}
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="landing-menu"
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center text-ink lg:hidden"
          >
            {open ? <X aria-hidden strokeWidth={1.5} /> : <Menu aria-hidden strokeWidth={1.5} />}
          </button>
        </div>

        <nav
          id="landing-menu"
          aria-label="Mobile"
          inert={!open}
          className={`grid border-sand bg-cream transition-[grid-template-rows] duration-500 lg:hidden ${
            open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="mx-auto flex max-w-[75rem] flex-col gap-1 px-6 py-4">
              {landing.nav.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("#") ? (
                    <a href={item.href} onClick={close} className={`${linkClass} block py-2.5`}>
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} onClick={close} className={`${linkClass} block py-2.5`}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-3">
                <a href={landing.navCta.href} onClick={close} className={`${btnPrimary} w-full`}>
                  {landing.navCta.label}
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}
