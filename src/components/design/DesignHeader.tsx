"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Img, type ImageName } from "@/components/design/Img";
import { NAV_LINKS, SERVICE_GROUPS, previewFor, type NavService } from "@/content/designNav";
import { css } from "@/lib/css";

type Props = {
  /** "wordmark" is the text-and-flourish logo used on the Self-Publishing page. */
  variant?: "image" | "wordmark";
  /** Marks a nav item as the current page. */
  current?: "self";
  /** Where the "Get a Written Quote" button points on this page. */
  quoteHref: string;
};

const ALL_ITEMS: NavService[] = SERVICE_GROUPS.flatMap((group) => group.items);

/**
 * The shared header of the redesigned pages: the design's top bar of links,
 * plus a Services mega menu — five groups, a live preview of the service
 * under the pointer or keyboard focus, and an accordion on small screens.
 */
export function DesignHeader({ variant = "image", current, quoteHref }: Props) {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState(ALL_ITEMS[0].slug);
  const rootRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const active = ALL_ITEMS.find((item) => item.slug === activeSlug) ?? ALL_ITEMS[0];
  const activeGroup = SERVICE_GROUPS.find((group) => group.items.includes(active));
  const preview = previewFor(active.slug);

  const openMenu = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(true);
  }, []);
  const closeSoon = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 160);
  }, []);
  const closeAll = useCallback(() => {
    window.clearTimeout(timer.current);
    setOpen(false);
    setMobileOpen(false);
  }, []);

  // Escape closes (and returns focus to the trigger); clicking elsewhere closes
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (open) triggerRef.current?.focus();
      closeAll();
    };
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, closeAll]);

  const selfCurrent = current === "self";

  return (
    <header
      ref={rootRef}
      style={css("background: #f5f0e7; border-bottom: 1px solid #d8cfbc; position: relative; z-index: 40")}
      onMouseLeave={closeSoon}
      onMouseEnter={() => window.clearTimeout(timer.current)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeSoon();
      }}
    >
      <div
        style={css(
          "max-width: 1200px; margin: 0 auto; padding: 14px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 32px",
        )}
      >
        {variant === "wordmark" ? (
          <Link
            href="/"
            aria-label="Dumont Publishing home"
            style={css(
              "display: flex; flex-direction: column; align-items: center; gap: 3px; text-decoration: none; color: #1b2433; line-height: 1",
            )}
          >
            <svg width="46" height="13" viewBox="0 0 46 13" fill="none" stroke="#a67c2e" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M23 12C18 6.5 10 5 2 7.5" />
              <path d="M23 12C28 6.5 36 5 44 7.5" />
              <path d="M23 11C19 4 12 1.5 6 2.5" />
              <path d="M23 11C27 4 34 1.5 40 2.5" />
            </svg>
            <span style={css("font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; letter-spacing: 1.5px")}>
              DUMONT
            </span>
            <span style={css("font-size: 9px; letter-spacing: 4px; color: #86621f; padding-left: 4px")}>PUBLISHING</span>
          </Link>
        ) : (
          <Link href="/" style={css("display: block; line-height: 0")}>
            <Img name="logo" alt="Dumont Publishing" priority style={css("display: block; height: 46px; width: auto")} />
          </Link>
        )}

        <button
          type="button"
          className="dp-burger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="dp-mobile-menu"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span aria-hidden className="dp-burger-bars" data-open={mobileOpen} />
        </button>

        <nav
          className="nav dp-nav-desktop"
          aria-label="Main"
          style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 10px 32px; font-size: 18px")}
        >
          <Link href={NAV_LINKS.hybrid.href}>{NAV_LINKS.hybrid.label}</Link>
          <Link
            href={NAV_LINKS.self.href}
            aria-current={selfCurrent ? "page" : undefined}
            style={selfCurrent ? css("border-bottom: 1px solid #7a2430") : undefined}
          >
            {NAV_LINKS.self.label}
          </Link>

          <span className="mm-item" onMouseEnter={openMenu}>
            <button
              ref={triggerRef}
              type="button"
              className="mm-trigger"
              aria-expanded={open}
              aria-controls="dp-mega-menu"
              onClick={() => (open ? setOpen(false) : openMenu())}
            >
              Services
              <svg width="11" height="7" viewBox="0 0 11 7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="mm-chevron" data-open={open}>
                <path d="M1 1l4.5 4.5L10 1" />
              </svg>
            </button>
          </span>

          <a href={NAV_LINKS.process.href}>{NAV_LINKS.process.label}</a>
          <Link href={NAV_LINKS.books.href}>{NAV_LINKS.books.label}</Link>
          <Link href={NAV_LINKS.about.href}>{NAV_LINKS.about.label}</Link>
          <a
            className="btn"
            href={quoteHref}
            style={css(
              "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 10px 22px; background: #7a2430; color: #fbf7ee; border-radius: 2px; font-size: 17px; line-height: 1.3",
            )}
          >
            Get a Written Quote
          </a>
        </nav>
      </div>

      {/* Services mega menu (desktop) */}
      <div
        id="dp-mega-menu"
        className="mm-panel"
        data-open={open}
        role="region"
        aria-label="Services"
        // inert while closed so hidden links are not reachable by keyboard
        {...(open ? {} : { inert: true })}
      >
        <div className="mm-inner">
          <div className="mm-main">
            <div className="mm-head">
              <p className="mm-eyebrow">Our Services</p>
              <Link href="/services/" className="mm-all">
                View all services <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="mm-cols">
              {SERVICE_GROUPS.map((group, index) => (
                <div key={group.number} className="mm-col" style={{ ["--i" as string]: index }}>
                  <p className="mm-num" aria-hidden>
                    {group.number}
                  </p>
                  <p className="mm-cat">{group.name}</p>
                  <ul className="mm-list">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/${item.slug}/`}
                          className="mm-link"
                          data-active={item.slug === active.slug}
                          onMouseEnter={() => setActiveSlug(item.slug)}
                          onFocus={() => setActiveSlug(item.slug)}
                          onClick={closeAll}
                        >
                          <span>{item.label}</span>
                          <span aria-hidden className="mm-arrow">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="mm-preview" aria-live="polite">
            <div key={active.slug} className="mm-preview-body">
              <div className="mm-cover">
                <Img name={active.cover as ImageName} alt="" style={css("display: block; width: 100%; height: auto")} />
              </div>
              <div>
                <p className="mm-preview-eyebrow">
                  {activeGroup?.number} · {activeGroup?.name}
                </p>
                <p className="mm-preview-title">{preview.heading}</p>
                <p className="mm-preview-text">{preview.description}</p>
                <Link href={`/${active.slug}/`} className="mm-go" onClick={closeAll}>
                  Explore {active.label} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="dp-mobile-menu" className="dp-mobile" data-open={mobileOpen} {...(mobileOpen ? {} : { inert: true })}>
        <ul className="dp-mobile-list">
          <li>
            <Link href={NAV_LINKS.hybrid.href} onClick={closeAll}>
              {NAV_LINKS.hybrid.label}
            </Link>
          </li>
          <li>
            <Link href={NAV_LINKS.self.href} onClick={closeAll} aria-current={selfCurrent ? "page" : undefined}>
              {NAV_LINKS.self.label}
            </Link>
          </li>
          <li>
            <button
              type="button"
              className="dp-acc-trigger"
              aria-expanded={mobileGroup === "all"}
              onClick={() => setMobileGroup(mobileGroup === "all" ? null : "all")}
            >
              Services
              <svg width="11" height="7" viewBox="0 0 11 7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="mm-chevron" data-open={mobileGroup === "all"}>
                <path d="M1 1l4.5 4.5L10 1" />
              </svg>
            </button>
            <div className="dp-acc" data-open={mobileGroup === "all"} {...(mobileGroup === "all" ? {} : { inert: true })}>
              <div>
                {SERVICE_GROUPS.map((group) => (
                  <div key={group.number} className="dp-acc-group">
                    <p>
                      <span aria-hidden>{group.number}</span> {group.name}
                    </p>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <Link href={`/${item.slug}/`} onClick={closeAll}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link href="/services/" onClick={closeAll} className="dp-acc-all">
                  View all services →
                </Link>
              </div>
            </div>
          </li>
          <li>
            <a href={NAV_LINKS.process.href} onClick={closeAll}>
              {NAV_LINKS.process.label}
            </a>
          </li>
          <li>
            <Link href={NAV_LINKS.books.href} onClick={closeAll}>
              {NAV_LINKS.books.label}
            </Link>
          </li>
          <li>
            <Link href={NAV_LINKS.about.href} onClick={closeAll}>
              {NAV_LINKS.about.label}
            </Link>
          </li>
        </ul>
        <a className="btn dp-mobile-cta" href={quoteHref} onClick={closeAll}>
          Get a Written Quote
        </a>
      </div>
    </header>
  );
}
