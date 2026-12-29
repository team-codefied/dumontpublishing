// Generated from the page design "book-distribution-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookDistributionPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Book Distribution Services · Print and eBook availability · Listings checked after setup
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
              Book Distribution Services
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book distribution that puts your book where readers already{" "}
              <em style={css("font-style: italic")}>shop</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We choose suitable channels with you, prepare your metadata, and configure pricing and
              territories for your print and eBook editions. Then we check that each listing is live and
              correct.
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
                See the Distribution Options
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Amazon KDP · IngramSpark · Online Retailers · Print Networks · International Markets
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
                  defaultValue="Distribution"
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
                  <option>Distribution</option>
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
            Publishing makes a book exist. Distribution makes it available.
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            A published book can still be hard to buy. If it is listed with a single retailer, in a single
            format or in a single territory, many readers who look for it will not find it where they shop.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            Distribution is the work of widening that availability. We help you choose suitable retailers and
            networks, prepare the metadata that listings depend on, and configure pricing and markets for each
            edition.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            We are clear about its limits. Distribution opens doors, but it does not guarantee a place on a
            bookstore shelf, and it does not sell the book for you.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Plan Your Distribution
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
              "display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 20%",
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
            Distribution options for your book
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            From a single retailer to international markets, these are the options we can set up.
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
                Amazon Book Distribution
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                {"Help preparing your listings and availability through Amazon's publishing channels."}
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
                Your Amazon listing is complete and set up correctly.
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
                Print Book Distribution
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Your paperback and hardcover editions prepared for relevant print distribution channels.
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
                The printed book can be ordered through those channels.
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
                eBook Distribution
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Your digital edition prepared for supported online retailers.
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
                {"Your eBook is prepared to each retailer's requirements."}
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
                International Book Distribution
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We explore suitable distribution options for readers in international markets.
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
                You know which markets are open to your book.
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
                Retail Distribution Support
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Guidance on making your book available through participating retail networks.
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
                You understand what retail availability means, and what it does not.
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
                Distribution Setup
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Help with metadata, pricing, format selection and platform configuration.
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
                Each listing is complete, consistent and correctly priced.
              </p>
            </div>
          </div>
          <p
            style={css(
              "margin: 56px 0 22px; text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 30px; line-height: 1; color: #a0762a",
            )}
          >
            Publishing or distribution?
          </p>
          <div
            style={css(
              "margin: 0 auto; max-width: 980px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 0; overflow: hidden; border: 1px solid #d8cfbc; background: #f5f0e7; border-radius: 2px",
            )}
          >
            <div style={css("padding: 26px 32px; border-right: 1px solid #d8cfbc; margin-right: -1px")}>
              <span
                style={css(
                  "display: block; margin-bottom: 4px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Publishing
              </span>
              <p style={css("margin: 0; color: #333946")}>
                Prepares your book and submits it to a platform, so that it exists as a product for sale.
              </p>
            </div>
            <div style={css("padding: 26px 32px; border-right: 1px solid #d8cfbc; margin-right: -1px")}>
              <span
                style={css(
                  "display: block; margin-bottom: 4px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Distribution
              </span>
              <p style={css("margin: 0; color: #333946")}>
                Widens where that product can be found and ordered, across retailers, formats and markets.
              </p>
            </div>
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
          Before your book is distributed, and after
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          Distribution starts from a published book. Each of these can be taken separately.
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
              Publishing
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Your book prepared and submitted on Amazon KDP and IngramSpark.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              A book has to be published before it can be distributed.
            </p>
            <Link
              href="/book-publishing-services/"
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
              Book Marketing
            </h3>
            <p style={css("margin: 0 0 10px")}>A launch plan, content and reader outreach.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Availability lets readers buy the book. Marketing gives them a reason to look for it.
            </p>
            <Link
              href="/book-marketing-services/"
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
            <p style={css("margin: 0 0 10px")}>Printed copies of your paperback or hardcover.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              For copies you sell or hand out yourself, outside retail channels.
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
              Audiobook Production
            </h3>
            <p style={css("margin: 0 0 10px")}>Your book narrated and produced as an audiobook.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Audio has its own platforms, prepared as part of that service.
            </p>
            <Link
              href="/audiobook-production-publishing/"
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
            How we set up your distribution
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. You choose the channels, and we check every listing after setup.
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
                Book and Format Assessment
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We look at your book, the editions you have and where it is available today.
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
                Platform Selection
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We recommend suitable platforms and channels, and you decide which to use.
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
                Metadata Preparation
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We prepare the title details, description, categories and keywords each listing depends on.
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
                Pricing and Markets
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We configure pricing and territories with you for each edition.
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
                Distribution Setup
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>We set up each edition on the chosen platforms.</p>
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
                Listing and Availability Checks
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We check that each listing is live, complete and correct, and tell you what we find.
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
              Discuss Distribution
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
            Wider availability, properly set up
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            A book is only as available as its setup allows. This is how we handle that setup.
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
                Honest about the limits
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Distribution opens doors. It does not guarantee a place on a bookstore shelf, and we say so.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                You choose the channels
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                We recommend suitable platforms and explain how they differ. The decision is yours.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Print and eBook separately
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Each edition is prepared for its own channels and requirements.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Metadata done carefully
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Titles, descriptions, categories and keywords are prepared so listings are complete and
                consistent.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Pricing set with you
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Prices and territories are configured with you, not chosen for you.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Checked after setup
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Listings and availability are checked once distribution is in place.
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
              Who book distribution is for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Distribution suits authors and small publishers whose book is published, or about to be, and
              should be easier to find and buy.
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
                  Authors with a newly published title
                </span>{" "}
                that is available in too few places.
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
                  Authors expanding beyond a single retailer
                </span>{" "}
                who want wider availability.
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
                  Authors with international readers
                </span>{" "}
                in markets the book does not yet reach.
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
                  Independent publishers
                </span>{" "}
                with several titles to set up.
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
                  Authors who want print and eBook availability
                </span>{" "}
                for the same book.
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
                  Authors unsure which channels suit their book
                </span>{" "}
                who want clear guidance first.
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
              Questions authors ask about distribution
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>What is the difference between publishing and distribution?</span>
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
                Publishing prepares your book and submits it to a platform, so that it exists as a product for
                sale. Distribution widens where that product can be found and ordered, across retailers,
                formats and markets.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Where can my book be distributed?</span>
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
                That depends on the book, its formats and the platforms you use. We work with services such as
                Amazon KDP and IngramSpark, which have different capabilities and distribution arrangements,
                and recommend the channels that suit your book.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can my book be distributed internationally?</span>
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
                Often, yes. We explore suitable options for international markets and configure territories
                and pricing with you. Availability in any market depends on the platform and its arrangements.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you handle both print and eBook distribution?</span>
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
                Yes. Print and digital editions are prepared separately, each for its own channels.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Does distribution guarantee a place in physical bookstores?</span>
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
                  "No. Distribution makes your book available for retailers to order. Whether a bookstore stocks it is the bookstore's decision."
                }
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
                Both depend on the number of editions, the platforms and the markets involved. You receive a
                written quote before you commit, and the time a listing takes to appear is set by each
                platform.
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
          name="hero-library"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%",
          )}
          priority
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
                Want your book in more places?
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Tell us where your book is available today and where you would like readers to find it. We
                will recommend the channels and send you a written quote.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Find Your Channels
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
