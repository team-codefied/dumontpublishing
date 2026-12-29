// Generated from the page design "self-publishing.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function SelfPublishingPage() {
  return (
    <DesignShell footer={<DesignFooter variant="self" />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Self-Publishing Services · Open to all authors · Your name, your ISBN, 100% of your royalties
      </div>
      <DesignHeader variant="wordmark" current="self" quoteHref="#quote" />
      <section id="top" style={css("background: #1b2433; color: #fbf7ee")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 112px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 56px 72px",
          )}
        >
          <div style={css("flex: 999 1 520px; min-width: 0")}>
            <p
              style={css(
                "margin: 0 0 22px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Self-Publishing Services · Open to all authors
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.6vw, 64px); line-height: 1.04; text-wrap: balance",
              )}
            >
              Publish in your own name. Keep <em style={css("font-style: italic")}>100%</em> of your
              royalties.
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              You choose the services. We edit, design and set up your book in your own retailer accounts, for
              1 fixed fee agreed in writing. The rights, the files and the royalties stay with you.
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
                href="#services"
                style={css(
                  "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; border: 1px solid #e9e1d0; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
                )}
              >
                See the Services
              </a>
            </div>
          </div>
          <div
            style={css(
              "flex: 1 1 360px; max-width: 460px; min-width: 0; background: #fffdf8; color: #1b2433; border-radius: 2px; padding: 10px; box-sizing: border-box",
            )}
          >
            <div style={css("border: 1px solid #d8cfbc; padding: 30px 30px 18px")}>
              <p
                style={css(
                  "margin: 0; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
                )}
              >
                What stays yours
              </p>
              <table
                className="led"
                style={css(
                  "width: 100%; border-collapse: separate; border-spacing: 0; overflow: clip; margin-top: 12px; font-size: 18px",
                )}
              >
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "width: 56%; text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc",
                      )}
                    >
                      Copyright
                    </th>
                    <td
                      style={css(
                        "width: 44%; text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; white-space: nowrap",
                      )}
                    >
                      Yours
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc",
                      )}
                    >
                      ISBN and imprint
                    </th>
                    <td
                      style={css(
                        "text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; white-space: nowrap",
                      )}
                    >
                      Yours
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc",
                      )}
                    >
                      Retailer accounts
                    </th>
                    <td
                      style={css(
                        "text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; white-space: nowrap",
                      )}
                    >
                      In your name
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc",
                      )}
                    >
                      Final book files
                    </th>
                    <td
                      style={css(
                        "text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; white-space: nowrap",
                      )}
                    >
                      Handed to you
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc",
                      )}
                    >
                      Royalties
                    </th>
                    <td
                      style={css(
                        "text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; white-space: nowrap",
                      )}
                    >
                      100% to you
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={css(
                        "text-align: left; font-weight: 400; padding: 13px 0; border-bottom: 1px solid #d8cfbc; color: #7a2430",
                      )}
                    >
                      {"Dumont's share of your sales"}
                    </th>
                    <td
                      style={css(
                        "text-align: right; padding: 13px 0; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 34px; line-height: 1; color: #7a2430",
                      )}
                    >
                      0%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section style={css("max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box")}>
        <p
          style={css(
            "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
          )}
        >
          How this path works
        </p>
        <h2
          style={css(
            "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
          )}
        >
          We do the publishing work. You stay the publisher.
        </h2>
        <div
          style={css(
            "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 56px; margin-top: 64px",
          )}
        >
          <div style={css("border-top: 1px solid #1b2433; padding-top: 26px")}>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2",
              )}
            >
              Your accounts
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Your book is published through Amazon KDP and IngramSpark accounts opened in your name. You hold
              the logins, and retailers pay you directly.
            </p>
          </div>
          <div style={css("border-top: 1px solid #1b2433; padding-top: 26px")}>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2",
              )}
            >
              Your imprint and ISBN
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              The ISBN is registered to you or your own imprint, not to Dumont. You are the publisher of
              record from day 1.
            </p>
          </div>
          <div style={css("border-top: 1px solid #1b2433; padding-top: 26px")}>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2",
              )}
            >
              1 fixed fee
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              You pay once for the services you choose, with the scope and price in writing before you commit.
              We take no share of your sales.
            </p>
          </div>
        </div>
      </section>
      <section
        id="services"
        style={css("background: #fffdf8; border-top: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc")}
      >
        <div style={css("max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            What you can hire us for
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
            )}
          >
            Take a full package or only the parts you need
          </h2>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); margin-top: 64px; border-top: 1px solid #d8cfbc; border-left: 1px solid #d8cfbc",
            )}
          >
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Book Writing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                From interviews or rough notes to a finished manuscript in your voice.
              </p>
              <Link
                href="/book-writing-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                {"Editing & Proofreading"}
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                Developmental, line and copy editing, then a final proofread.
              </p>
              <Link
                href="/book-editing-proofreading-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Cover Design
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                An original cover for your print and eBook editions.
              </p>
              <Link
                href="/book-cover-design-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                {"Formatting & Typesetting"}
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                A typeset print interior and a clean eBook file.
              </p>
              <Link
                href="/book-formatting-typesetting-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Book Publishing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                Setup in your own accounts and listing with Amazon, IngramSpark and retailers worldwide.
              </p>
              <Link
                href="/book-publishing-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Book Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                Paperback, hardcover and illustrated editions, in short or long runs.
              </p>
              <Link
                href="/book-printing-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Book Marketing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                Launch plans, author websites and review outreach, with no guaranteed outcomes.
              </p>
              <Link
                href="/book-marketing-services/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; gap: 10px; padding: 32px 28px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <h3
                style={css(
                  "margin: 0; min-height: 60px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.2",
                )}
              >
                Audiobooks
              </h3>
              <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
                Your book produced as an audiobook and published to audio retailers.
              </p>
              <Link
                href="/audiobook-production-publishing/"
                style={css("font-size: 17px; text-decoration: none; padding: 9px 0")}
              >
                Learn more →
              </Link>
            </div>
          </div>
          <p style={css("margin: 36px 0 0; text-align: center; color: #3d4350")}>
            Every service is quoted separately or as part of a package.{" "}
            <a href="#quote">Get a written quote</a>
          </p>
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
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.88)")}></div>
        <div
          style={css(
            "position: relative; max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box",
          )}
        >
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0; text-align: center",
            )}
          >
            Your terms
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
            )}
          >
            You pay for the work once. The book is yours.
          </h2>
          <div
            style={css(
              "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 40px 56px; margin-top: 64px",
            )}
          >
            <div style={css("border-top: 1px solid #56607a; padding-top: 28px")}>
              <p
                style={css(
                  "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 76px; line-height: 1; color: #e3c9a0",
                )}
              >
                100%
              </p>
              <h3
                style={css(
                  "margin: 14px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                of your rights
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The copyright, the ISBN and the final files stay in your name.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 28px")}>
              <p
                style={css(
                  "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 76px; line-height: 1; color: #e3c9a0",
                )}
              >
                100%
              </p>
              <h3
                style={css(
                  "margin: 14px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                of your royalties
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Retailers pay you directly. We take no share of your sales.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 28px")}>
              <p
                style={css(
                  "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 76px; line-height: 1; color: #e3c9a0",
                )}
              >
                1
              </p>
              <h3
                style={css(
                  "margin: 14px 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
                )}
              >
                fixed fee
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Agreed in writing for the services you choose, before any work starts.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="process"
        style={css("max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box")}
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
          From manuscript to published in 4 steps
        </h2>
        <div
          style={css(
            "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 40px 48px; margin-top: 64px",
          )}
        >
          <div>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 58px; line-height: 1; color: #7a2430",
              )}
            >
              I
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              {"Consultation & quote"}
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Tell us where your book stands and what you need. You get a fixed written quote before you
              commit to anything.
            </p>
          </div>
          <div>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 58px; line-height: 1; color: #7a2430",
              )}
            >
              II
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              {"Editing & design"}
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Your manuscript is edited and proofread, then your cover and interior are designed for print and
              eBook.
            </p>
          </div>
          <div>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 58px; line-height: 1; color: #7a2430",
              )}
            >
              III
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              Setup in your accounts
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              We set up your book in your own Amazon KDP and IngramSpark accounts, with your ISBN, metadata
              and pricing.
            </p>
          </div>
          <div>
            <p
              style={css(
                "margin: 0 0 12px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 58px; line-height: 1; color: #7a2430",
              )}
            >
              IV
            </p>
            <h3
              style={css(
                "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2",
              )}
            >
              {"Launch & handover"}
            </h3>
            <p style={css("margin: 0; color: #3d4350")}>
              Your book goes on sale and the final files are handed to you. From then on, retailers pay your
              royalties directly to you.
            </p>
          </div>
        </div>
      </section>
      <section
        style={css("background: #fffdf8; border-top: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc")}
      >
        <div style={css("max-width: 1000px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box")}>
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            Which path fits
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
            )}
          >
            Self-publishing or hybrid?
          </h2>
          <div
            style={css("overflow-x: auto; margin-top: 56px; border: 1px solid #d8cfbc; border-radius: 2px")}
          >
            <table
              className="cmp"
              style={css(
                "width: 100%; min-width: 660px; border-collapse: separate; border-spacing: 0; overflow: clip; text-align: left; font-size: 17px",
              )}
            >
              <thead>
                <tr>
                  <th
                    scope="col"
                    style={css("width: 24%; padding: 18px 20px; border-bottom: 1px solid #d8cfbc")}
                  >
                    <br />
                  </th>
                  <th
                    scope="col"
                    style={css(
                      "width: 38%; padding: 18px 20px; border-bottom: 1px solid #d8cfbc; background: #ede4d2; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px; line-height: 1.2",
                    )}
                  >
                    Self-Publishing Services
                  </th>
                  <th
                    scope="col"
                    style={css(
                      "width: 38%; padding: 18px 20px; border-bottom: 1px solid #d8cfbc; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px; line-height: 1.2",
                    )}
                  >
                    Hybrid Publishing
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    Who it is for
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    Open to all authors
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    Selective, by submission
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    Published under
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    Your name or your own imprint
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    The Dumont imprint
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    ISBN
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    Yours
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    {"Dumont's"}
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    Royalties
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    100% of what retailers pay, direct to you
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    Royalties on net receipts
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    What you pay
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    1 fixed fee per service or package
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    1 fixed fee, by length and genre
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    Marketing
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    Optional, quoted separately
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    Launch and marketing plan included
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; font-weight: 500")}
                  >
                    Best if you want
                  </th>
                  <td
                    style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; background: #f5efe2")}
                  >
                    Full control and every royalty
                  </td>
                  <td style={css("padding: 17px 20px; border-bottom: 1px solid #d8cfbc; color: #3d4350")}>
                    {"A publisher's imprint and bookstore reach"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={css("margin: 32px 0 0; text-align: center; color: #3d4350")}>
            {"Would a publisher's imprint suit your book better?"}{" "}
            <Link href="/#hybrid">See how hybrid publishing works →</Link>
          </p>
        </div>
      </section>
      <section style={css("max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box")}>
        <p
          style={css(
            "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
          )}
        >
          Money, plainly
        </p>
        <h2
          style={css(
            "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-align: center; text-wrap: balance",
          )}
        >
          What you pay and what you earn
        </h2>
        <div
          style={css(
            "display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 32px; margin-top: 64px",
          )}
        >
          <div
            style={css(
              "background: #1b2433; color: #ede6d6; border-radius: 2px; padding: 44px; box-sizing: border-box",
            )}
          >
            <p
              style={css(
                "margin: 0 0 12px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              What you pay
            </p>
            <h3
              style={css(
                "margin: 0 0 16px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 36px; line-height: 1.15; color: #fbf7ee",
              )}
            >
              1 fixed fee, agreed first
            </h3>
            <p style={css("margin: 0 0 22px")}>
              You pay for the services you choose, set out in a written quote before any work starts. We take
              no percentage of your sales, now or later.
            </p>
            <div style={css("display: flex; flex-direction: column; gap: 10px")}>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>Single services or full packages</span>
              </div>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>Fixed written quote before you commit</span>
              </div>
              <div style={css("display: flex; gap: 12px; align-items: baseline")}>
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
                <span>No share of your royalties</span>
              </div>
            </div>
          </div>
          <div
            style={css(
              "background: #ede4d2; border: 1px solid #d8cfbc; border-radius: 2px; padding: 44px; box-sizing: border-box",
            )}
          >
            <p
              style={css(
                "margin: 0 0 12px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430",
              )}
            >
              What you earn
            </p>
            <h3
              style={css(
                "margin: 0 0 16px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 36px; line-height: 1.15",
              )}
            >
              Royalties paid straight to you
            </h3>
            <p style={css("margin: 0 0 16px; color: #333946")}>
              Retailers pay you directly, at their own rates. Amazon KDP currently pays up to 70% on eBooks
              and up to 60% on print, less printing cost. Each retailer sets its rates and can change them.
            </p>
            <p style={css("margin: 0; color: #333946")}>
              We do not guarantee sales. No honest publisher can.
            </p>
          </div>
        </div>
      </section>
      <section id="faq" style={css("background: #fffdf8; border-top: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 40px 72px",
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
            <p style={css("margin: 20px 0 0; color: #3d4350")}>
              Something else on your mind? <Link href="/contact-us/">Write to us</Link>
            </p>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                Do I keep the rights to my book?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                Yes. You own the copyright, the ISBN and every final file. We take no rights in your book.
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                Whose accounts is my book published in?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                Yours. Your book is set up in Amazon KDP and IngramSpark accounts opened in your name, and you
                hold the logins. Retailers pay you directly.
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                Can I hire you for 1 service only?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                Yes. Take a single service, such as editing or a cover, or a full package from manuscript to
                publication.
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                How much does it cost?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                It depends on the services you choose and what your manuscript needs. You get a fixed written
                quote before you commit to anything.
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                How long does it take?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                {
                  "It depends on your book's length and the services you choose. Your quote includes a timeline, so you know before you commit."
                }
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                Will my book be in bookstores?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                {
                  "Bookstores and libraries can order it through IngramSpark. Whether a store stocks it is the store's decision, so we do not promise shelf placement."
                }
              </p>
            </div>
            <div style={css("padding: 24px 0; border-bottom: 1px solid #d8cfbc")}>
              <h3
                style={css(
                  "margin: 0 0 8px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                Do you guarantee sales or reviews?
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                No. No honest publisher can. We commit to the work in your quote: a professionally produced
                book, published in your own accounts.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="quote" style={css("background: #ede4d2; border-top: 1px solid #d8cfbc")}>
        <div
          style={css(
            "max-width: 1200px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 48px 72px",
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
                <span>A fixed price for each service you choose</span>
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
                <span>Your rights, ISBN and accounts stay yours</span>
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
                <span>No share of your royalties</span>
              </div>
            </div>
            <p style={css("margin: 28px 0 0; color: #333946")}>
              Questions first? <Link href="/contact-us/">Write to us</Link>
            </p>
          </div>
          <QuoteForm
            style={css(
              "flex: 999 1 520px; min-width: 0; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; padding: 40px; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px",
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
                rows={4}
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
