// Generated from the page designs' footers. The standard footer is shared by every page
// except Self-Publishing, which has its own wordmark and shorter text.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { css } from "@/lib/css";

export function DesignFooter({ variant = "standard" }: { variant?: "standard" | "self" }) {
  return variant === "self" ? (
    <footer className="foot" style={css("background: #1b2433; color: #b9b2a3; font-size: 15px")}>
      <div style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px 32px; box-sizing: border-box")}>
        <div style={css("display: flex; flex-wrap: wrap; gap: 40px 72px")}>
          <div style={css("flex: 1 1 280px; min-width: 0")}>
            <p
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; letter-spacing: 1.5px; line-height: 1; color: #fbf7ee",
              )}
            >
              DUMONT
            </p>
            <p style={css("margin: 6px 0 0; font-size: 9px; letter-spacing: 4px; color: #e3c9a0")}>
              PUBLISHING
            </p>
            <p style={css("margin: 20px 0 0; max-width: 340px; font-size: 16px")}>
              Book publishing and author services, from manuscript development to production, distribution and
              promotion.
            </p>
          </div>
          <div style={css("flex: 2 1 380px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Our Services
            </p>
            <div
              style={css(
                "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 0 32px; font-size: 16px",
              )}
            >
              <Link href="/book-writing-services/" style={css("padding: 6px 0")}>
                Book Writing
              </Link>{" "}
              <Link href="/ghostwriting-services/" style={css("padding: 6px 0")}>
                Ghostwriting
              </Link>{" "}
              <Link href="/book-editing-proofreading-services/" style={css("padding: 6px 0")}>
                {"Editing & Proofreading"}
              </Link>{" "}
              <Link href="/book-cover-design-services/" style={css("padding: 6px 0")}>
                Cover Design
              </Link>{" "}
              <Link href="/book-formatting-typesetting-services/" style={css("padding: 6px 0")}>
                {"Formatting & Typesetting"}
              </Link>{" "}
              <Link href="/book-publishing-services/" style={css("padding: 6px 0")}>
                Book Publishing
              </Link>{" "}
              <Link href="/book-distribution-services/" style={css("padding: 6px 0")}>
                Distribution
              </Link>{" "}
              <Link href="/book-printing-services/" style={css("padding: 6px 0")}>
                Book Printing
              </Link>{" "}
              <Link href="/book-marketing-services/" style={css("padding: 6px 0")}>
                Book Marketing
              </Link>{" "}
              <Link href="/audiobook-production-publishing/" style={css("padding: 6px 0")}>
                Audiobook Production
              </Link>
            </div>
          </div>
          <div style={css("flex: 1 1 160px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Explore
            </p>
            <div style={css("display: flex; flex-direction: column; font-size: 16px")}>
              <Link href="/#hybrid" style={css("padding: 6px 0")}>
                Hybrid Publishing
              </Link>{" "}
              <a href="#top" style={css("padding: 6px 0")}>
                Self-Publishing
              </a>{" "}
              <Link href="/about-us/" style={css("padding: 6px 0")}>
                About
              </Link>{" "}
              <Link href="/blog/" style={css("padding: 6px 0")}>
                Blog
              </Link>{" "}
              <Link href="/contact-us/" style={css("padding: 6px 0")}>
                Contact
              </Link>
            </div>
          </div>
        </div>
        <p style={css("margin: 56px 0 0; padding-top: 24px; border-top: 1px solid #3a4254")}>
          © 2026 Dumont Publishing. All rights reserved.
        </p>
      </div>
    </footer>
  ) : (
    <footer className="foot" style={css("background: #1b2433; color: #b9b2a3; font-size: 15px")}>
      <div style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px 32px; box-sizing: border-box")}>
        <div style={css("display: flex; flex-wrap: wrap; gap: 40px 72px")}>
          <div style={css("flex: 1 1 280px; min-width: 0")}>
            <Link href="/" style={css("display: inline-block; line-height: 0")}>
              <Img
                name="logo-inverse"
                alt="Dumont Publishing"
                style={css("display: block; height: 50px; width: auto")}
              />
            </Link>
            <p style={css("margin: 22px 0 0; max-width: 360px; font-size: 16px")}>
              A professional book publishing and author-services company that supports authors throughout the
              publishing journey—from early manuscript development to book production, publication
              preparation, distribution, and promotion.
            </p>
          </div>
          <div style={css("flex: 2 1 380px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Our Services
            </p>
            <div
              style={css(
                "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 0 32px; font-size: 16px",
              )}
            >
              <Link href="/book-writing-services/" style={css("padding: 6px 0")}>
                Book Writing
              </Link>{" "}
              <Link href="/ghostwriting-services/" style={css("padding: 6px 0")}>
                Ghostwriting
              </Link>{" "}
              <Link href="/book-editing-proofreading-services/" style={css("padding: 6px 0")}>
                {"Editing & Proofreading"}
              </Link>{" "}
              <Link href="/book-cover-design-services/" style={css("padding: 6px 0")}>
                Cover Design
              </Link>{" "}
              <Link href="/book-formatting-typesetting-services/" style={css("padding: 6px 0")}>
                {"Formatting & Typesetting"}
              </Link>{" "}
              <Link href="/book-publishing-services/" style={css("padding: 6px 0")}>
                Book Publishing
              </Link>{" "}
              <Link href="/book-distribution-services/" style={css("padding: 6px 0")}>
                Distribution
              </Link>{" "}
              <Link href="/book-printing-services/" style={css("padding: 6px 0")}>
                Book Printing
              </Link>{" "}
              <Link href="/book-marketing-services/" style={css("padding: 6px 0")}>
                Book Marketing
              </Link>{" "}
              <Link href="/audiobook-production-publishing/" style={css("padding: 6px 0")}>
                Audiobook Production
              </Link>
            </div>
          </div>
          <div style={css("flex: 1 1 160px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Explore
            </p>
            <div style={css("display: flex; flex-direction: column; font-size: 16px")}>
              <Link href="/services/" style={css("padding: 6px 0")}>
                Our Services
              </Link>{" "}
              <Link href="/about-us/" style={css("padding: 6px 0")}>
                About
              </Link>{" "}
              <Link href="/blog/" style={css("padding: 6px 0")}>
                Blog
              </Link>{" "}
              <Link href="/contact-us/" style={css("padding: 6px 0")}>
                Contact
              </Link>
            </div>
          </div>
        </div>
        <p style={css("margin: 56px 0 0; padding-top: 24px; border-top: 1px solid #3a4254")}>
          © 2026 Dumont Publishing. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
