// Generated from the page design "book-formatting-typesetting-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookFormattingPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        {
          "Formatting & Typesetting Services · Paperback, hardcover and eBook · You check the proof before final files"
        }
      </div>
      <DesignHeader quoteHref="#quote" />
      <section id="top" style={css("background: #1b2433; color: #fbf7ee")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 76px 24px 84px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 56px 72px",
          )}
        >
          <div style={css("flex: 999 1 520px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 22px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              {"Book Formatting & Typesetting Services"}
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book formatting and typesetting that readers never{" "}
              <em style={css("font-style: italic")}>notice</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We set your manuscript as a print interior and prepare your eBook, with type, spacing and layout
              chosen for comfortable reading. You check a proof before the final files are prepared.
            </p>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; margin-top: 40px")}>
              <a
                href="#quote"
                className="btn"
                style={css(
                  "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                Get a Written Quote
              </a>{" "}
              <a
                href="#offers"
                style={css(
                  "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; border: 1px solid #e9e1d0; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                See What We Format
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              {"Novels · Nonfiction · Children's · Illustrated · Academic"}
            </p>
          </div>
          <QuoteForm
            id="quote"
            aria-label="Quote request"
            style={css(
              "scroll-margin-top: 24px; flex: 1 1 380px; max-width: 470px; min-width: 0; padding: 10px; background: #fffdf8; color: #1b2433; border-radius: 2px; box-sizing: border-box",
            )}
          >
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 12px; padding: 26px 28px 28px; border: 1px solid #d8cfbc",
              )}
            >
              <div>
                <p
                  style={css(
                    "margin: 0 0 6px; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Start here
                </p>
                <h2
                  style={css(
                    "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 31px; line-height: 1.15",
                  )}
                >
                  Get your written quote
                </h2>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <label htmlFor="h-name" style={css("font-size: 15px; line-height: 1.4")}>
                  Name
                </label>
                <input
                  id="h-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 9px 12px; min-height: 44px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                />
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <label htmlFor="h-email" style={css("font-size: 15px; line-height: 1.4")}>
                  Email
                </label>
                <input
                  id="h-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 9px 12px; min-height: 44px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                />
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <label htmlFor="h-stage" style={css("font-size: 15px; line-height: 1.4")}>
                  Manuscript stage
                </label>
                <select
                  defaultValue="Finished manuscript"
                  id="h-stage"
                  name="stage"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 9px 12px; min-height: 44px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                >
                  <option>Finished manuscript</option>
                  <option>Draft in progress</option>
                  <option>Idea only (ghostwriting)</option>
                </select>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 4px")}>
                <label htmlFor="h-service" style={css("font-size: 15px; line-height: 1.4")}>
                  Service you need
                </label>
                <select
                  defaultValue={"Formatting & Typesetting"}
                  id="h-service"
                  name="service"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 9px 12px; min-height: 44px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                >
                  <option>Book Writing</option>
                  <option>Book Publishing</option>
                  <option>Cover Design</option>
                  <option>{"Editing & Proofreading"}</option>
                  <option>Audiobooks</option>
                  <option>Book Marketing</option>
                  <option>Book Printing</option>
                  <option>{"Formatting & Typesetting"}</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <label
                style={css(
                  "display: flex; gap: 10px; align-items: flex-start; font-size: 15px; line-height: 1.45; color: #333946",
                )}
              >
                <input
                  type="checkbox"
                  name="consent"
                  style={css(
                    "width: 17px; height: 17px; margin: 3px 0 0; flex-shrink: 0; accent-color: #7a2430",
                  )}
                />
                I agree to Dumont Publishing using these details to reply to my enquiry.
              </label>{" "}
              <SubmitButton
                className="btn"
                style={css(
                  "min-height: 48px; padding: 12px 24px; background: #7a2430; color: #fbf7ee; border: 0; border-radius: 2px; font: inherit; font-size: 18px; line-height: 1.3; cursor: pointer",
                )}
              >
                Request My Quote
              </SubmitButton>
              <FormStatus />
            </div>
          </QuoteForm>
        </div>
      </section>
      <section
        style={css(
          "max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 48px 80px",
        )}
      >
        <div style={css("flex: 999 1 480px; min-width: 0")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
            )}
          >
            Overview
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
            )}
          >
            Margins, type and spacing do quiet work
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            A reader should never have to think about the page. When the margins are comfortable, the type is
            well chosen and each chapter opens cleanly, they simply keep reading. When something is off, they
            notice at once, even if they cannot say why.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            Typesetting is the work of getting that right. We set the trim size, choose the type, style the
            chapters and place every image, table and page number so the book reads the way a published book
            should.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            Print and digital pages behave very differently, so each edition is prepared for its own format.
            You check a proof of the layout before the final files are prepared.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Request a Formatting Quote
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <Img
            name="band-library"
            alt="Curved shelves of books in a circular library"
            style={css(
              "display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 85%",
            )}
          />
        </div>
      </section>
      <section
        id="offers"
        style={css("background: #fffdf8; border-top: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc")}
      >
        <div style={css("max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            What we offer
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            Interiors for every format and every kind of book
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Each format has its own rules. We set the page to suit the way your book will be read.
          </p>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 0; margin-top: 56px; border-top: 1px solid #d8cfbc; border-left: 1px solid #d8cfbc",
            )}
          >
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                01
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Paperback Formatting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A clean, readable interior set to your trim size, with consistent chapter openings, headers
                and page numbers.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                The paperback is comfortable to read from the first page to the last.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                02
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Hardcover Formatting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A layout prepared for the hardcover edition, with its own page setup and margins.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                The hardcover is laid out for its own format.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                03
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                eBook Formatting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A digital edition prepared for reading devices and publishing platforms, where the text
                reflows to fit each screen.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                The book stays readable on a phone, a tablet or an e-reader.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                04
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                {"Children's Book Formatting"}
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Text and illustrations arranged in a layout suited to the age of the reader.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                Words and pictures work together on every spread.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                05
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Illustrated Book Formatting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Images, captions and graphics placed cleanly alongside the text.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                Images support the text instead of interrupting it.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <span
                aria-hidden="true"
                style={css(
                  "font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 34px; line-height: 1; color: #a0762a",
                )}
              >
                06
              </span>
              <h3
                style={css(
                  "margin: 16px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Academic and Educational Typesetting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                References, tables, footnotes and figures set in a clear, consistent structure.
              </p>
              <p
                style={css(
                  "margin: 18px 0 0; min-height: 76px; padding-top: 14px; border-top: 1px solid #d8cfbc; font-size: 17px; color: #333946",
                )}
              >
                <span
                  style={css(
                    "display: block; margin-bottom: 2px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Benefit
                </span>
                Complex material stays easy to navigate.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={css("background: #ede4d2; border-bottom: 1px solid #d8cfbc")}>
        <div
          style={css("max-width: 1200px; margin: 0 auto; padding: 76px 24px 80px; box-sizing: border-box")}
        >
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            In detail
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            What formatting includes
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            From the size of the page to the files you publish, these are the 8 parts of the interior we set
            for you.
          </p>
          <div className="fm" style={css("margin-top: 48px")}>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="104" y="28" width="78" height="102" fill="#000000" opacity="0.35" />
                <rect x="101" y="24" width="78" height="102" fill="#fbf7ee" />
                <line x1="101" y1="13" x2="179" y2="13" stroke="#e3c9a0" strokeWidth="1.1" />
                <line x1="101" y1="9" x2="101" y2="17" stroke="#e3c9a0" strokeWidth="1.1" />
                <line x1="179" y1="9" x2="179" y2="17" stroke="#e3c9a0" strokeWidth="1.1" />
                <line x1="89" y1="24" x2="89" y2="126" stroke="#e3c9a0" strokeWidth="1.1" />
                <line x1="85" y1="24" x2="93" y2="24" stroke="#e3c9a0" strokeWidth="1.1" />
                <line x1="85" y1="126" x2="93" y2="126" stroke="#e3c9a0" strokeWidth="1.1" />
                <rect
                  x="111"
                  y="34"
                  width="58"
                  height="82"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="0.9"
                  strokeDasharray="3 2.5"
                />
                <rect x="116" y="42" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="50" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="58" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="66" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="74" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="82" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="90" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="98" width="48" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="116" y="106" width="29" height="3" rx="1.5" fill="#cfc6b2" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Trim size and page setup
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Page size and margins, set for each edition.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="58" y="30" width="160" height="88" fill="#000000" opacity="0.35" />
                <rect x="55" y="26" width="160" height="88" fill="#fbf7ee" />
                <line x1="64" y1="92" x2="148" y2="92" stroke="#7a2430" strokeWidth="0.9" />
                <line
                  x1="64"
                  y1="67"
                  x2="148"
                  y2="67"
                  stroke="#7a2430"
                  strokeWidth="0.9"
                  strokeDasharray="3 2.5"
                />
                <text
                  x="70"
                  y="92"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="600"
                  fontSize="62"
                  fill="#1b2433"
                >
                  Aa
                </text>
                <rect x="162" y="46" width="30" height="5" rx="1.5" fill="#1b2433" />
                <rect x="162" y="60" width="42" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="162" y="68" width="42" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="162" y="76" width="42" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="162" y="84" width="25" height="3" rx="1.5" fill="#cfc6b2" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Typography
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Typefaces, sizes and spacing chosen for easy reading.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="96" y="18" width="84" height="112" fill="#000000" opacity="0.35" />
                <rect x="93" y="14" width="84" height="112" fill="#fbf7ee" />
                <rect x="124" y="29" width="22" height="2.5" rx="1.2" fill="#8a7f6a" />
                <rect x="113" y="37" width="44" height="4.5" rx="1.5" fill="#1b2433" />
                <path d="M135 49.5 L138.5 53 L135 56.5 L131.5 53 Z" fill="#7a2430" />
                <text
                  x="103"
                  y="87"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="700"
                  fontSize="28"
                  fill="#7a2430"
                >
                  T
                </text>
                <rect x="123" y="68" width="44" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="123" y="76" width="44" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="123" y="84" width="44" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="92" width="63" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="100" width="63" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="108" width="63" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="116" width="38" height="3" rx="1.5" fill="#cfc6b2" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Chapter styling
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Chapter openings and headings in one consistent style.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="96" y="18" width="84" height="112" fill="#000000" opacity="0.35" />
                <rect x="93" y="14" width="84" height="112" fill="#fbf7ee" />
                <rect x="93" y="14" width="84" height="20" fill="#7a2430" opacity="0.1" />
                <rect x="93" y="106" width="84" height="20" fill="#7a2430" opacity="0.1" />
                <rect x="115" y="22" width="40" height="3.5" rx="1.5" fill="#7a2430" />
                <rect x="104" y="44" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="52" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="60" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="68" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="76" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="84" width="62" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="104" y="92" width="37" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="127" y="114" width="16" height="3.5" rx="1.5" fill="#7a2430" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Headers and footers
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  The running lines at the top and foot of the page.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="56" y="22" width="80" height="104" fill="#000000" opacity="0.35" />
                <rect x="53" y="18" width="80" height="104" fill="#fbf7ee" />
                <rect x="140" y="22" width="80" height="104" fill="#000000" opacity="0.35" />
                <rect x="137" y="18" width="80" height="104" fill="#fbf7ee" />
                <rect x="63" y="30" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="38" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="46" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="54" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="62" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="70" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="78" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="86" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="63" y="94" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="30" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="38" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="46" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="54" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="62" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="70" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="78" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="86" width="60" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="147" y="94" width="36" height="3" rx="1.5" fill="#cfc6b2" />
                <circle cx="70" cy="110" r="8.5" fill="none" stroke="#7a2430" strokeWidth="0.9" />
                <circle cx="200" cy="110" r="8.5" fill="none" stroke="#7a2430" strokeWidth="0.9" />
                <text
                  x="70"
                  y="114"
                  textAnchor="middle"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="700"
                  fontSize="12"
                  fill="#7a2430"
                >
                  24
                </text>
                <text
                  x="200"
                  y="114"
                  textAnchor="middle"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="700"
                  fontSize="12"
                  fill="#7a2430"
                >
                  25
                </text>
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Page numbering
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Numbers in the right place on every page.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="96" y="18" width="84" height="112" fill="#000000" opacity="0.35" />
                <rect x="93" y="14" width="84" height="112" fill="#fbf7ee" />
                <rect x="103" y="23" width="64" height="36" fill="#d8ceb6" />
                <circle cx="154" cy="33" r="4.5" fill="#c9a35a" />
                <path d="M103 59 L122 38 L134 50 L143 42 L167 59 Z" fill="#7a2430" opacity="0.85" />
                <rect x="121" y="64" width="28" height="2.5" rx="1.2" fill="#8a7f6a" />
                <rect x="103" y="72" width="64" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="103" y="80" width="64" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="103" y="91" width="64" height="9" fill="#7a2430" opacity="0.18" />
                <rect x="103" y="91" width="64" height="27" fill="none" stroke="#7a2430" strokeWidth="0.9" />
                <line x1="103" y1="100" x2="167" y2="100" stroke="#7a2430" strokeWidth="0.7" />
                <line x1="103" y1="109" x2="167" y2="109" stroke="#7a2430" strokeWidth="0.7" />
                <line x1="124.3" y1="91" x2="124.3" y2="118" stroke="#7a2430" strokeWidth="0.7" />
                <line x1="145.6" y1="91" x2="145.6" y2="118" stroke="#7a2430" strokeWidth="0.7" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Images and tables
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Images, captions, tables and figures set with the text.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="36" y="29" width="64" height="90" fill="#000000" opacity="0.35" />
                <rect x="33" y="25" width="64" height="90" fill="#fbf7ee" />
                <rect x="106" y="29" width="64" height="90" fill="#000000" opacity="0.35" />
                <rect x="103" y="25" width="64" height="90" fill="#fbf7ee" />
                <rect x="176" y="29" width="64" height="90" fill="#000000" opacity="0.35" />
                <rect x="173" y="25" width="64" height="90" fill="#fbf7ee" />
                <rect x="47" y="52" width="36" height="4.5" rx="1.5" fill="#1b2433" />
                <rect x="53" y="61" width="24" height="2.5" rx="1.2" fill="#8a7f6a" />
                <path d="M65 72.5 L68.5 76 L65 79.5 L61.5 76 Z" fill="#7a2430" />
                <rect x="55" y="88" width="20" height="2.5" rx="1.2" fill="#8a7f6a" />
                <rect x="59" y="103" width="12" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="36" width="24" height="4" rx="1.5" fill="#1b2433" />
                <rect x="113" y="48" width="28" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="48" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="56" width="33" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="56" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="64" width="24" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="64" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="72" width="31" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="72" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="80" width="27" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="80" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="88" width="33" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="88" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="113" y="96" width="22" height="2.5" rx="1.2" fill="#cfc6b2" />
                <rect x="151" y="96" width="6" height="2.5" rx="1.2" fill="#7a2430" />
                <rect x="183" y="36" width="18" height="4" rx="1.5" fill="#1b2433" />
                <rect x="183" y="48" width="18" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="48" width="14" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="55" width="13" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="55" width="19" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="62" width="20" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="62" width="12" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="69" width="15" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="69" width="17" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="76" width="19" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="76" width="15" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="83" width="12" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="83" width="20" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="90" width="17" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="90" width="13" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="97" width="14" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="97" width="18" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="183" y="104" width="20" height="2.2" rx="1.1" fill="#cfc6b2" />
                <rect x="209" y="104" width="16" height="2.2" rx="1.1" fill="#cfc6b2" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Front and back matter
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Title page, contents and the pages around your text.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 270 140"
                style={css("display: block; width: 100%; height: auto; background: #1b2433")}
              >
                <rect x="61" y="30" width="66" height="88" fill="#000000" opacity="0.35" />
                <rect x="58" y="26" width="66" height="88" fill="#fbf7ee" />
                <line x1="46" y1="26" x2="54" y2="26" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="58" y1="14" x2="58" y2="22" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="128" y1="26" x2="136" y2="26" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="124" y1="14" x2="124" y2="22" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="46" y1="114" x2="54" y2="114" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="58" y1="118" x2="58" y2="126" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="128" y1="114" x2="136" y2="114" stroke="#e3c9a0" strokeWidth="1" />
                <line x1="124" y1="118" x2="124" y2="126" stroke="#e3c9a0" strokeWidth="1" />
                <rect x="68" y="38" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="46" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="54" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="62" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="70" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="78" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="86" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="94" width="46" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="68" y="102" width="28" height="3" rx="1.5" fill="#cfc6b2" />
                <rect
                  x="156"
                  y="18"
                  width="62"
                  height="104"
                  rx="7"
                  fill="#2b3548"
                  stroke="#e3c9a0"
                  strokeWidth="1"
                />
                <rect x="162" y="26" width="50" height="82" fill="#fbf7ee" />
                <rect x="168" y="35" width="22" height="3.5" rx="1.5" fill="#1b2433" />
                <rect x="168" y="46" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="54" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="62" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="70" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="78" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="86" width="38" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="168" y="94" width="23" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="181" y="113" width="12" height="2" rx="1" fill="#e3c9a0" />
              </svg>
              <div style={css("padding: 18px 20px 22px")}>
                <h3
                  style={css(
                    "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.2; color: #1b2433",
                  )}
                >
                  Print and digital files
                </h3>
                <p style={css("margin: 0; font-size: 16px; line-height: 1.5; color: #3d4350")}>
                  Print-ready PDF files, and a digital file for your eBook.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section style={css("max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box")}>
        <p
          style={css(
            "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
          )}
        >
          Related services
        </p>
        <h2
          style={css(
            "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
          )}
        >
          What comes before and after the interior
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          Formatting starts from a final text and ends in files. Each can be taken separately.
        </p>
        <div
          style={css(
            "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr)); gap: 40px 40px; margin-top: 60px",
          )}
        >
          <div
            style={css(
              "display: flex; flex-direction: column; border-top: 1px solid #1b2433; padding-top: 24px",
            )}
          >
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
              )}
            >
              {"Editing & Proofreading"}
            </h3>
            <p style={css("margin: 0 0 10px")}>Editing and a final proofread before the text is set.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Changes after typesetting mean reworking pages, so the text should be final first.
            </p>
            <Link
              href="/book-editing-proofreading-services/"
              style={css("font-size: 17px; text-decoration: none; padding: 12px 0 0")}
            >
              Learn more →
            </Link>
          </div>
          <div
            style={css(
              "display: flex; flex-direction: column; border-top: 1px solid #1b2433; padding-top: 24px",
            )}
          >
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
              )}
            >
              Book Cover Design
            </h3>
            <p style={css("margin: 0 0 10px")}>
              A cover for each edition, designed to sit with the interior.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The page count of the finished interior sets the spine width of the print cover.
            </p>
            <Link
              href="/book-cover-design-services/"
              style={css("font-size: 17px; text-decoration: none; padding: 12px 0 0")}
            >
              Learn more →
            </Link>
          </div>
          <div
            style={css(
              "display: flex; flex-direction: column; border-top: 1px solid #1b2433; padding-top: 24px",
            )}
          >
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
              )}
            >
              Book Printing
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Printed copies of your paperback or hardcover, in short or long runs.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The print-ready interior file is what the printer works from.
            </p>
            <Link
              href="/book-printing-services/"
              style={css("font-size: 17px; text-decoration: none; padding: 12px 0 0")}
            >
              Learn more →
            </Link>
          </div>
          <div
            style={css(
              "display: flex; flex-direction: column; border-top: 1px solid #1b2433; padding-top: 24px",
            )}
          >
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
              )}
            >
              Publishing
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Your book set up and submitted on Amazon KDP and IngramSpark.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The formatted files are what gets uploaded.
            </p>
            <Link
              href="/book-publishing-services/"
              style={css("font-size: 17px; text-decoration: none; padding: 12px 0 0")}
            >
              Learn more →
            </Link>
          </div>
        </div>
        <div style={css("display: flex; justify-content: center; margin-top: 52px")}>
          <Link
            href="/self-publishing/"
            style={css(
              "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
            )}
          >
            Explore Our Services
          </Link>
        </div>
      </section>
      <section id="process" style={css("background: #fffdf8; border-top: 1px solid #d8cfbc")}>
        <div style={css("max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            How it works
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            How we format your book
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. You review a proof before the final files are prepared.
          </p>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 44px 48px; margin-top: 60px",
            )}
          >
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                I
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Manuscript and Brief
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You send us the final manuscript and tell us which editions you plan to publish.
              </p>
            </div>
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                II
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Page Setup
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We set the trim size, margins and page structure for each edition.
              </p>
            </div>
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                III
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Type and Styling
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We choose the typefaces and style the chapters, headings, headers and page numbers.
              </p>
            </div>
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                IV
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Layout
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We set the full text and place the images, tables, and front and back matter.
              </p>
            </div>
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                V
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Your Proof
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You review the layout and send us your corrections.
              </p>
            </div>
            <div style={css("border-top: 1px solid #1b2433; padding-top: 22px")}>
              <p
                style={css(
                  "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 50px; line-height: 1; color: #7a2430",
                )}
              >
                VI
              </p>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                Final Files
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We check the corrected layout and prepare the print and digital files for your platforms.
              </p>
            </div>
          </div>
          <div style={css("display: flex; justify-content: center; margin-top: 52px")}>
            <a
              href="#quote"
              className="btn"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Get Your Book Formatted
            </a>
          </div>
        </div>
      </section>
      <section style={css("position: relative; overflow: hidden; background: #1b2433; color: #fbf7ee")}>
        <Img
          name="books-backdrop"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 45%",
          )}
        />
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.88)")}></div>
        <div
          style={css(
            "position: relative; max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box",
          )}
        >
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0; text-align: center",
            )}
          >
            Why Dumont Publishing
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center; color: #fbf7ee",
            )}
          >
            Set with care, checked before delivery
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            The interior is where your reader spends all their time. This is how we treat it.
          </p>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 56px; margin-top: 60px",
            )}
          >
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Built for long reading
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Type, spacing and margins are chosen so the page stays comfortable across a full-length book.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Each edition in its format
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Print and eBook editions are prepared separately, because paper and screens behave
                differently.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                You check the proof
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                You review the layout and request corrections before the final files are prepared.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                To platform specifications
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Files are prepared against the current specifications of Amazon KDP and IngramSpark.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Consistent throughout
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Chapter openings, headings, headers and page numbers follow the same style from start to
                finish.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Quoted before we begin
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                What the formatting covers is set out in a written quote before any work starts.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={css("background: #f5f0e7")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px 72px",
          )}
        >
          <div style={css("flex: 1 1 340px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
              )}
            >
              Who it is for
            </p>
            <h2
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
              )}
            >
              Who formatting and typesetting are for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Formatting suits any author with a final text who needs it turned into print and eBook files.
            </p>
          </div>
          <div style={css("flex: 999 1 520px; min-width: 0; border-top: 1px solid #1b2433")}>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  First-time self-publishers
                </span>{" "}
                who have a manuscript but not yet a book file.
              </span>
            </div>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  Authors of illustrated books
                </span>{" "}
                with images, captions and graphics to place.
              </span>
            </div>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  Academic authors
                </span>{" "}
                with references, tables and footnotes.
              </span>
            </div>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  {"Children's book authors"}
                </span>{" "}
                combining text and illustrations.
              </span>
            </div>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  Authors reformatting an older title
                </span>{" "}
                for a new edition or platform.
              </span>
            </div>
            <div
              style={css(
                "display: flex; gap: 14px; align-items: baseline; padding: 17px 0; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                width="14"
                height="11"
                viewBox="0 0 14 11"
                fill="none"
                stroke="#7a2430"
                strokeWidth="1.6"
                aria-hidden="true"
                style={css("flex-shrink: 0")}
              >
                <path d="M1 6l4 4L13 1" />
              </svg>
              <span>
                <span
                  style={css(
                    "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px",
                  )}
                >
                  Authors preparing for KDP or IngramSpark
                </span>{" "}
                who need files that meet the specifications.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" style={css("background: #fffdf8; border-top: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 84px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px 72px",
          )}
        >
          <div style={css("flex: 1 1 300px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
              )}
            >
              Straight answers
            </p>
            <h2
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
              )}
            >
              Questions authors ask about formatting
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>What is the difference between formatting and typesetting?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                Formatting covers the overall setup of the book: trim size, margins, styles and the files for
                each edition. Typesetting is the finer work of arranging the text on the page, such as type,
                spacing and line breaks. We do both as a single service.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you format my book for Amazon KDP?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                Yes. We prepare paperback, hardcover and eBook interiors for Amazon KDP and IngramSpark
                according to their current specifications.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you format books with images and tables?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                {
                  "Yes. We place images, captions, tables and figures, including for illustrated, children's and academic books."
                }
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will I receive print-ready files?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                Yes. Print editions are delivered as print-ready PDF files, and the eBook as a digital file
                prepared for your publishing platform.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you reformat a book that is already published?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                Yes. Send us the current files or the manuscript and tell us what needs to change, such as a
                new trim size, a new edition or a different platform.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>How much does it cost, and how long does it take?</span>
                <svg
                  className="faq-ic"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1.4"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M8 1v14M1 8h14" />
                </svg>
              </summary>
              <p style={css("margin: 0; padding: 0 0 24px; max-width: 720px; color: #3d4350")}>
                Both depend on the length of the book, the editions you need and how complex the layout is.
                You receive a written quote before you commit to anything.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section
        style={css(
          "position: relative; overflow: hidden; background: #1b2433; color: #fbf7ee; border-bottom: 1px solid #3a4254",
        )}
      >
        <Img
          name="open-book"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 58%",
          )}
        />
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.9)")}></div>
        <div
          style={css(
            "position: relative; max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box",
          )}
        >
          <div
            style={css(
              "display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 32px 64px; padding: 48px 52px; border: 1px solid rgba(227, 201, 160, 0.5); border-radius: 2px",
            )}
          >
            <div style={css("flex: 999 1 520px; min-width: 0")}>
              <p
                style={css(
                  "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(30px, 2.9vw, 42px); line-height: 1.2; text-wrap: balance",
                )}
              >
                Ready to see your book typeset?
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Send us your final manuscript and tell us which editions you plan to publish. We will come
                back with a written quote for the interior.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Start Formatting
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
