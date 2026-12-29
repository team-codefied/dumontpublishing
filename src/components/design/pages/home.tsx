// Generated from the page design "home.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function HomePage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Hybrid publishing · Selective by design · You keep your rights and earn higher royalties
      </div>
      <DesignHeader quoteHref="#consult" />
      <section id="top" className="onink" style={css("background: #1b2433; color: #fbf7ee")}>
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
              {"Hybrid publisher · US & Europe"}
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              The standards of a traditional publisher. The{" "}
              <em style={css("font-style: italic")}>royalties</em> of self-publishing.
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              You invest in your book’s production. We bring editorial rigour, our imprint, worldwide
              distribution and a launch plan, and pay you royalties on net receipts.
            </p>
            <div style={css("display: flex; flex-wrap: wrap; gap: 16px; margin-top: 40px")}>
              <a
                href="#consult"
                className="btn"
                style={css(
                  "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                Get a Written Quote
              </a>{" "}
              <a
                href="#hybrid"
                style={css(
                  "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; border: 1px solid #e9e1d0; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                How Hybrid Works
              </a>
            </div>
            <div
              style={css(
                "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 10px 28px; margin-top: 40px; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 16px; line-height: 1.45; color: #e9e1d0",
              )}
            >
              <div style={css("display: flex; gap: 10px; align-items: baseline")}>
                <svg
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  fill="none"
                  stroke="#e3c9a0"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M1 6l4 4L13 1" />
                </svg>
                <span>Every manuscript reviewed by an editor</span>
              </div>
              <div style={css("display: flex; gap: 10px; align-items: baseline")}>
                <svg
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  fill="none"
                  stroke="#e3c9a0"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M1 6l4 4L13 1" />
                </svg>
                <span>Royalties paid on net receipts</span>
              </div>
              <div style={css("display: flex; gap: 10px; align-items: baseline")}>
                <svg
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  fill="none"
                  stroke="#e3c9a0"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  style={css("flex-shrink: 0")}
                >
                  <path d="M1 6l4 4L13 1" />
                </svg>
                <span>A plain-English agreement</span>
              </div>
            </div>
            <p style={css("margin: 22px 0 0; font-size: 16px; color: #d9d1c0")}>
              Prefer to keep your own imprint?{" "}
              <Link href="/self-publishing/">Explore our self-publishing services →</Link>
            </p>
          </div>
          <QuoteForm
            aria-label="Quote request"
            style={css(
              "flex: 1 1 380px; max-width: 470px; min-width: 0; padding: 10px; background: #fffdf8; color: #1b2433; border-radius: 2px; box-sizing: border-box",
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
                  defaultValue="Book Writing"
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
      <div style={css("background: #fffdf8; border-bottom: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 24px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 36px",
          )}
        >
          <span
            style={css("font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #7a2430")}
          >
            Distributed through
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            Amazon
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            IngramSpark
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            {"Barnes & Noble"}
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            Apple Books
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            Kobo
          </span>{" "}
          <span
            style={css(
              "font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 23px",
            )}
          >
            Audible
          </span>
        </div>
      </div>
      <section
        id="hybrid"
        style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box")}
      >
        <div style={css("display: flex; flex-wrap: wrap; align-items: center; gap: 48px 72px")}>
          <div style={css("flex: 999 1 460px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
              )}
            >
              Why hybrid
            </p>
            <h2
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
              )}
            >
              The best of both publishing worlds
            </h2>
            <p style={css("margin: 20px 0 0; max-width: 540px; font-size: 20px; color: #3d4350")}>
              We follow the Independent Book Publishers Association’s Hybrid Publisher Criteria, so you can
              hold us to a published standard.
            </p>
          </div>
          <div style={css("flex: 1 1 380px; max-width: 500px; min-width: 0")}>
            <Img
              name="open-book"
              alt="An open book suspended in mid-air between stacks of old books in a dim bookshop"
              style={css(
                "display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: center 69%; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
              )}
            />
          </div>
        </div>
        <p
          style={css(
            "margin: 56px 0 16px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #5a6072",
          )}
        >
          Traditional, hybrid and self-publishing compared
        </p>
        <div
          style={css("overflow-x: auto; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px")}
        >
          <table
            className="cmp"
            style={css(
              "width: 100%; min-width: 720px; border-collapse: separate; border-spacing: 0; overflow: clip; text-align: left; font-size: 17px",
            )}
          >
            <thead>
              <tr>
                <th
                  scope="col"
                  style={css("width: 25%; padding: 20px 22px; border-bottom: 1px solid #1b2433")}
                >
                  <br />
                </th>
                <th
                  scope="col"
                  style={css(
                    "width: 22%; padding: 20px 22px; border-bottom: 1px solid #1b2433; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; line-height: 1.2",
                  )}
                >
                  Traditional
                </th>
                <th
                  scope="col"
                  style={css(
                    "width: 31%; padding: 20px 22px; border-bottom: 1px solid #1b2433; background: #ede4d2; color: #7a2430; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; line-height: 1.2",
                  )}
                >
                  Dumont Publishing (hybrid)
                </th>
                <th
                  scope="col"
                  style={css(
                    "width: 22%; padding: 20px 22px; border-bottom: 1px solid #1b2433; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; line-height: 1.2",
                  )}
                >
                  Self-publishing
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                >
                  Who pays for production
                </th>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Publisher
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}>
                  You, one fixed fee
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  You
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                >
                  Royalties
                </th>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Typically 7–15%
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}>
                  Above traditional rates, on net receipts
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Up to 70% (retailer rates)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                >
                  Selective / vetted
                </th>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Yes, agent required
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}>
                  Yes, direct submission
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  No
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                >
                  {"Professional editing & design"}
                </th>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Included
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}>
                  Included
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  You hire it
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                >
                  {"Imprint & distribution"}
                </th>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Publisher’s
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}>
                  {"Our imprint, bookstore & online"}
                </td>
                <td style={css("padding: 17px 22px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                  Mostly online
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section
        id="services"
        style={css("background: #fffdf8; border-top: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc")}
      >
        <div style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            Choose your path
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
            )}
          >
            Two ways to publish with us
          </h2>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 32px; margin-top: 64px",
            )}
          >
            <div
              style={css(
                "display: flex; flex-direction: column; background: #1b2433; color: #ede6d6; border-radius: 2px; padding: 44px; box-sizing: border-box",
              )}
            >
              <p
                style={css(
                  "margin: 0 0 12px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0",
                )}
              >
                Selective · By submission
              </p>
              <h3
                style={css(
                  "margin: 0 0 14px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 38px; line-height: 1.15; color: #fbf7ee",
                )}
              >
                Hybrid Publishing
              </h3>
              <p style={css("margin: 0 0 24px")}>
                For authors who want a publisher’s imprint, editorial rigour and bookstore reach, with
                royalties far above traditional rates.
              </p>
              <div
                style={css(
                  "display: flex; flex-direction: column; margin-bottom: 32px; border-top: 1px solid #3a4254",
                )}
              >
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #3a4254",
                  )}
                >
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 14 11"
                    fill="none"
                    stroke="#e3c9a0"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    style={css("flex-shrink: 0")}
                  >
                    <path d="M1 6l4 4L13 1" />
                  </svg>
                  <span>{"Published under the Dumont imprint & ISBNs"}</span>
                </div>
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #3a4254",
                  )}
                >
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 14 11"
                    fill="none"
                    stroke="#e3c9a0"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    style={css("flex-shrink: 0")}
                  >
                    <path d="M1 6l4 4L13 1" />
                  </svg>
                  <span>Royalties on net receipts</span>
                </div>
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #3a4254",
                  )}
                >
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 14 11"
                    fill="none"
                    stroke="#e3c9a0"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    style={css("flex-shrink: 0")}
                  >
                    <path d="M1 6l4 4L13 1" />
                  </svg>
                  <span>{"Launch & marketing plan included"}</span>
                </div>
              </div>
              <a
                href="#consult"
                className="btn"
                style={css(
                  "align-self: flex-start; margin-top: auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                Get a Written Quote
              </a>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; background: #f5f0e7; border: 1px solid #d8cfbc; border-radius: 2px; padding: 44px; box-sizing: border-box",
              )}
            >
              <p
                style={css(
                  "margin: 0 0 12px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Open to all authors
              </p>
              <h3
                style={css(
                  "margin: 0 0 14px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 38px; line-height: 1.15",
                )}
              >
                Self-Publishing Services
              </h3>
              <p style={css("margin: 0 0 24px; color: #333946")}>
                For authors who want full control. You hire our editors and designers for exactly what you
                need, and publish under your own name.
              </p>
              <div
                style={css(
                  "display: flex; flex-direction: column; margin-bottom: 32px; border-top: 1px solid #d8cfbc",
                )}
              >
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #d8cfbc",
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
                  <span>Your imprint, your ISBN, 100% of your royalties</span>
                </div>
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #d8cfbc",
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
                  <span>Packages or individual services</span>
                </div>
                <div
                  style={css(
                    "display: flex; gap: 12px; align-items: baseline; padding: 12px 0; border-bottom: 1px solid #d8cfbc",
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
                  <span>Fixed written quote before you commit</span>
                </div>
              </div>
              <Link
                href="/self-publishing/"
                style={css(
                  "align-self: flex-start; margin-top: auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                Explore Our Services
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            style={css(
              "display: flex; align-items: center; justify-content: center; gap: 12px; margin: 60px 0 18px",
            )}
          >
            <span style={css("width: 48px; height: 1px; background: #c9a86a")}></span>{" "}
            <svg width="9" height="9" viewBox="0 0 10 10" fill="#a0762a">
              <path d="M5 0l5 5-5 5-5-5z" />
            </svg>{" "}
            <span style={css("width: 48px; height: 1px; background: #c9a86a")}></span>
          </div>
          <h3
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(28px, 2.5vw, 34px); line-height: 1.2; text-align: center",
            )}
          >
            Professional services for either path
          </h3>
          <p style={css("margin: 14px auto 0; max-width: 680px; text-align: center; color: #3d4350")}>
            Whether you publish under the Dumont imprint or your own, the same services are open to you.
            Choose a full package or a single service, with a fixed written quote before you commit.
          </p>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 0 56px; margin-top: 36px",
            )}
          >
            <div style={css("border-top: 1px solid #1b2433")}>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  01
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Book Writing
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    We turn your interviews, notes or outline into a complete manuscript that sounds like you.
                  </p>
                </div>
                <Link
                  href="/book-writing-services/"
                  className="svc-go"
                  aria-label="Learn more about Book Writing"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  02
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    {"Editing & Proofreading"}
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    Big-picture, line and copy editing, finished with a final proofread.
                  </p>
                </div>
                <Link
                  href="/book-editing-proofreading-services/"
                  className="svc-go"
                  aria-label={"Learn more about Editing & Proofreading"}
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  03
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Cover Design
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    A cover designed for your book alone, ready for print and eBook.
                  </p>
                </div>
                <Link
                  href="/book-cover-design-services/"
                  className="svc-go"
                  aria-label="Learn more about Cover Design"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  04
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    {"Formatting & Typesetting"}
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    Clean, typeset pages for print and a properly built eBook file.
                  </p>
                </div>
                <Link
                  href="/book-formatting-typesetting-services/"
                  className="svc-go"
                  aria-label={"Learn more about Formatting & Typesetting"}
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
            </div>
            <div style={css("border-top: 1px solid #1b2433")}>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  05
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Book Publishing
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    Your book set up and listed with Amazon, IngramSpark and retailers worldwide, under our
                    imprint or yours.
                  </p>
                </div>
                <Link
                  href="/book-publishing-services/"
                  className="svc-go"
                  aria-label="Learn more about Book Publishing"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  06
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Book Printing
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    Paperback, hardcover and illustrated editions, printed in short or long runs.
                  </p>
                </div>
                <Link
                  href="/book-printing-services/"
                  className="svc-go"
                  aria-label="Learn more about Book Printing"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  07
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Book Marketing
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    A launch plan, an author website and review outreach. We do not promise sales or reviews.
                  </p>
                </div>
                <Link
                  href="/book-marketing-services/"
                  className="svc-go"
                  aria-label="Learn more about Book Marketing"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
              <div
                className="svc"
                style={css(
                  "display: flex; align-items: flex-start; gap: 20px; padding: 20px 16px; border-bottom: 1px solid #d8cfbc",
                )}
              >
                <span
                  aria-hidden="true"
                  style={css(
                    "flex: 0 0 50px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 36px; line-height: 0.95; color: #a0762a",
                  )}
                >
                  08
                </span>
                <div style={css("flex: 1 1 auto; min-width: 0")}>
                  <h4
                    style={css(
                      "margin: 0 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.2",
                    )}
                  >
                    Audiobooks
                  </h4>
                  <p style={css("margin: 0; font-size: 17px; color: #3d4350")}>
                    Your book produced as a narrated audiobook and released to audio retailers.
                  </p>
                </div>
                <Link
                  href="/audiobook-production-publishing/"
                  className="svc-go"
                  aria-label="Learn more about Audiobooks"
                  style={css(
                    "flex: 0 0 44px; align-self: center; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; box-sizing: border-box; border-radius: 50%",
                  )}
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M1 6h13M9.500 1.500L14 6l-4.500 4.500" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={css("position: relative; overflow: hidden; background: #1b2433; color: #fbf7ee")}>
        <Img
          name="band-library"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%",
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
                  "margin: 0 0 16px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0",
                )}
              >
                Dumont Publishing · Hybrid publisher
              </p>
              <p
                style={css(
                  "margin: 0; max-width: 760px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(30px, 2.9vw, 42px); line-height: 1.2; text-wrap: balance",
                )}
              >
                We take on fewer books, so every one we publish gets the attention it deserves.
              </p>
            </div>
            <a
              href="#consult"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 32px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Get a Written Quote
            </a>
          </div>
        </div>
      </section>
      <section
        id="process"
        style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box")}
      >
        <p
          style={css(
            "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
          )}
        >
          How it works
        </p>
        <h2
          style={css(
            "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
          )}
        >
          From submission to bookshop shelf
        </h2>
        <div
          style={css(
            "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 40px 48px; margin-top: 64px",
          )}
        >
          <div style={css("border-top: 1px solid #1b2433; padding-top: 24px")}>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 54px; line-height: 1; color: #7a2430",
              )}
            >
              I
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              {"Submission & review"}
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              An editor reads your sample. We only take on books we believe can sell.
            </p>
          </div>
          <div style={css("border-top: 1px solid #1b2433; padding-top: 24px")}>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 54px; line-height: 1; color: #7a2430",
              )}
            >
              II
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              Clear agreement
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              A plain-English contract: one fixed fee, your royalty rate, your rights.
            </p>
          </div>
          <div style={css("border-top: 1px solid #1b2433; padding-top: 24px")}>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 54px; line-height: 1; color: #7a2430",
              )}
            >
              III
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              {"Editing & design"}
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Your named editor and designer work to trade-publishing standards.
            </p>
          </div>
          <div style={css("border-top: 1px solid #1b2433; padding-top: 24px")}>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 54px; line-height: 1; color: #7a2430",
              )}
            >
              IV
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              Publication
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Released under our imprint and ISBNs, with a marketing plan and regular royalty statements.
            </p>
          </div>
        </div>
      </section>
      <section id="books" style={css("background: #1b2433; color: #ede6d6")}>
        <div style={css("max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0; text-align: center",
            )}
          >
            From our authors
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; color: #fbf7ee; text-wrap: balance",
            )}
          >
            Books we’ve helped bring to life
          </h2>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 44px 48px; max-width: 900px; margin: 56px auto 0",
            )}
          >
            <div>
              <Img
                name="cover-a-thousand-little-moments"
                alt="Book cover of “A Thousand Little Moments” by Emily Carter — Romance"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                A Thousand Little Moments
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>Emily Carter · Romance</p>
            </div>
            <div>
              <Img
                name="cover-behind-closed-doors"
                alt={"Book cover of “Behind Closed Doors” by Daniel Brooks — Mystery & Thriller"}
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Behind Closed Doors
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>
                {"Daniel Brooks · Mystery & Thriller"}
              </p>
            </div>
            <div>
              <Img
                name="cover-the-kingdom-of-forgotten-stars"
                alt="Book cover of “The Kingdom of Forgotten Stars” by Olivia Hayes — Fantasy"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The Kingdom of Forgotten Stars
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>Olivia Hayes · Fantasy</p>
            </div>
            <div>
              <Img
                name="cover-beyond-the-last-horizon"
                alt="Book cover of “Beyond the Last Horizon” by Nathan Cole — Science Fiction"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Beyond the Last Horizon
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>Nathan Cole · Science Fiction</p>
            </div>
            <div>
              <Img
                name="cover-the-house-beneath-the-silence"
                alt="Book cover of “The House Beneath the Silence” by Rebecca Stone — Horror"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The House Beneath the Silence
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>Rebecca Stone · Horror</p>
            </div>
            <div>
              <Img
                name="cover-the-power-of-starting-again"
                alt="Book cover of “The Power of Starting Again” by James Bennett — Self-Help"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The Power of Starting Again
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>James Bennett · Self-Help</p>
            </div>
            <div>
              <Img
                name="cover-a-life-beyond-limits"
                alt={"Book cover of “A Life Beyond Limits” by Michael Anderson — Biography & Memoir"}
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                A Life Beyond Limits
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>
                {"Michael Anderson · Biography & Memoir"}
              </p>
            </div>
            <div>
              <Img
                name="cover-the-little-fox-and-the-secret-forest"
                alt="Book cover of “The Little Fox and the Secret Forest” by Sophie Miller — Children’s Fiction"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45)",
                )}
              />
              <p
                style={css(
                  "margin: 20px 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 21px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The Little Fox and the Secret Forest
              </p>
              <p style={css("margin: 0; font-size: 16px; color: #b9b2a3")}>
                Sophie Miller · Children’s Fiction
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="about"
        style={css(
          "max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 48px 80px",
        )}
      >
        <div style={css("flex: 1 1 440px; min-width: 0")}>
          <Img
            name="monogram"
            alt="Dumont Publishing monogram"
            style={css("display: block; height: 60px; width: auto; margin-bottom: 28px")}
          />
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
            )}
          >
            Who you’ll work with
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
            )}
          >
            A small, selective house with real people behind every book
          </h2>
        </div>
        <div
          style={css(
            "flex: 1 1 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <div style={css("padding: 36px 40px; border: 1px solid #d8cfbc")}>
            <p
              style={css(
                "margin: 0; padding-bottom: 26px; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 27px; line-height: 1.3; color: #1b2433",
              )}
            >
              We publish a limited list each year, and every book is led by a named editor you can call, not a
              sales agent.
            </p>
            <p style={css("margin: 24px 0 0; font-size: 19px; color: #3d4350")}>
              We work with authors across the United States and Europe.
            </p>
          </div>
        </div>
      </section>
      <section id="faq" style={css("background: #fffdf8; border-top: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px 72px",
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
              Questions authors ask us
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Is hybrid publishing the same as vanity publishing?</span>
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
                No. A vanity press publishes anything it’s paid for. We review every submission, decline books
                we don’t believe in, publish to trade standards and pay royalties well above traditional
                rates.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Who owns the rights to my book?</span>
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
                You do. Our hybrid agreement licenses publication rights, and your contract sets out the terms
                plainly. With self-publishing, everything is yours from day one.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>How much does it cost?</span>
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
                Hybrid publishing is one fixed fee that depends on length and genre. Self-publishing is quoted
                by service or package. You get a written quote before you commit to anything.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>What happens if my manuscript isn’t accepted?</span>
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
                We’ll tell you why, honestly, and suggest next steps. That may be revisions, a different
                route, or our self-publishing services if they’re a better fit.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you guarantee sales?</span>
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
                No honest publisher can. We guarantee a professionally produced book, real distribution and a
                launch plan, and we’ll be clear about what to expect for your genre.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section id="consult" style={css("background: #ede4d2; border-top: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 72px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 48px 72px",
          )}
        >
          <div style={css("flex: 1 1 340px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
              )}
            >
              Start here
            </p>
            <h2
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance",
              )}
            >
              Get your written quote
            </h2>
            <p style={css("margin: 20px 0 28px; color: #333946")}>
              Tell us where your book stands and which services you need. We reply with a fixed quote, and you
              commit to nothing until you accept it.
            </p>
            <div style={css("display: flex; flex-direction: column; gap: 12px")}>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>Fixed written quote before you commit</span>
              </div>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>A plain-English agreement</span>
              </div>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>Every manuscript reviewed by an editor</span>
              </div>
            </div>
            <p style={css("margin: 28px 0 0; color: #333946")}>
              Questions first? <Link href="/contact-us/">Write to us</Link>
            </p>
          </div>
          <QuoteForm
            style={css(
              "flex: 999 1 520px; min-width: 0; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; padding: 36px; box-sizing: border-box; display: flex; flex-direction: column; gap: 18px",
            )}
          >
            <div
              style={css(
                "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 22px",
              )}
            >
              <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                <label htmlFor="q-name" style={css("font-size: 16px")}>
                  Name
                </label>
                <input
                  id="q-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 12px 14px; min-height: 48px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                />
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                <label htmlFor="q-email" style={css("font-size: 16px")}>
                  Email
                </label>
                <input
                  id="q-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 12px 14px; min-height: 48px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                />
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                <label htmlFor="q-stage" style={css("font-size: 16px")}>
                  Manuscript stage
                </label>
                <select
                  defaultValue="Finished manuscript"
                  id="q-stage"
                  name="stage"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 12px 14px; min-height: 48px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                >
                  <option>Finished manuscript</option>
                  <option>Draft in progress</option>
                  <option>Idea only (ghostwriting)</option>
                </select>
              </div>
              <div style={css("display: flex; flex-direction: column; gap: 6px")}>
                <label htmlFor="q-words" style={css("font-size: 16px")}>
                  Approximate word count
                </label>
                <input
                  id="q-words"
                  name="words"
                  type="text"
                  inputMode="numeric"
                  style={css(
                    "font: inherit; font-size: 17px; padding: 12px 14px; min-height: 48px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px",
                  )}
                />
              </div>
            </div>
            <fieldset style={css("margin: 0; padding: 0; border: 0; min-width: 0")}>
              <legend style={css("padding: 0; margin-bottom: 10px; font-size: 16px")}>
                Services you need
              </legend>
              <div
                style={css(
                  "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr)); gap: 10px",
                )}
              >
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="book-writing"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Book Writing
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="book-publishing"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Book Publishing
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="cover-design"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Cover Design
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="editing-proofreading"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  {"Editing & Proofreading"}
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="audiobooks"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Audiobooks
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="book-marketing"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Book Marketing
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="book-printing"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Book Printing
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="formatting-typesetting"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  {"Formatting & Typesetting"}
                </label>{" "}
                <label
                  style={css(
                    "display: flex; align-items: center; gap: 10px; min-height: 46px; box-sizing: border-box; padding: 8px 14px; border: 1px solid #a89d84; border-radius: 2px; font-size: 17px",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    defaultValue="unsure"
                    style={css("width: 17px; height: 17px; margin: 0; flex-shrink: 0; accent-color: #7a2430")}
                  />
                  Not sure yet
                </label>
              </div>
            </fieldset>
            <div style={css("display: flex; flex-direction: column; gap: 6px")}>
              <label htmlFor="q-about" style={css("font-size: 16px")}>
                About your book (optional)
              </label>
              <textarea
                id="q-about"
                name="about"
                rows={3}
                style={css(
                  "font: inherit; font-size: 17px; padding: 12px 14px; box-sizing: border-box; background: #fffdf8; color: #1b2433; border: 1px solid #a89d84; border-radius: 2px; resize: vertical",
                )}
              />
            </div>
            <label
              style={css(
                "display: flex; gap: 12px; align-items: flex-start; font-size: 16px; color: #333946",
              )}
            >
              <input
                type="checkbox"
                name="consent"
                style={css(
                  "width: 18px; height: 18px; margin: 4px 0 0; flex-shrink: 0; accent-color: #7a2430",
                )}
              />
              I agree to Dumont Publishing using these details to reply to my enquiry.
            </label>{" "}
            <SubmitButton
              className="btn"
              style={css(
                "align-self: flex-start; min-height: 48px; padding: 14px 32px; background: #7a2430; color: #fbf7ee; border: 0; border-radius: 2px; font: inherit; font-size: 18px; line-height: 1.3; cursor: pointer",
              )}
            >
              Request My Quote
            </SubmitButton>
            <FormStatus />
          </QuoteForm>
        </div>
      </section>
    </DesignShell>
  );
}
