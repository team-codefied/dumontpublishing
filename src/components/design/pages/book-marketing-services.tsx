// Generated from the page design "book-marketing-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookMarketingPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Book Marketing Services · Launch, author brand and reader outreach · Honest reporting on every
        campaign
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
              Book Marketing Services
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book marketing that helps the right readers <em style={css("font-style: italic")}>find</em> your
              book
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We work out who your readers are, position your book for them and build the launch plan, content
              and campaigns to reach them. You get honest reporting, and no promises about sales or reviews.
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
                See the Marketing Options
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Launch · Social Media · Author Brand · Amazon Listing · Email · Reviews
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
                  defaultValue="Book Marketing"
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
            Being published and being found are different jobs
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            A book does not find its readers simply by being on sale. Someone has to decide who it is for, how
            to describe it to them and where those readers spend their time.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            That is the work of book marketing. We define your audience, position the book for it and choose
            the channels worth your effort, then create the content and campaigns to match.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            No one can promise sales, rankings or reviews, and we do not. What we commit to is a clear plan,
            work you approve before it goes out and reporting on what is happening.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Plan Your Book Marketing
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <div
            style={css(
              "position: relative; aspect-ratio: 4 / 5; overflow: hidden; box-sizing: border-box; padding: 0 16px; background: #ede4d2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px",
            )}
          >
            <div
              aria-hidden="true"
              style={css(
                "position: absolute; left: -14%; top: 24%; width: 128%; height: 50%; border-radius: 50%; background: #f5f0e7",
              )}
            ></div>
            <div
              aria-hidden="true"
              style={css(
                "position: absolute; left: 6%; top: 14%; width: 56%; height: 34%; border-radius: 50%; background: #f5f0e7",
              )}
            ></div>
            <div
              aria-hidden="true"
              style={css(
                "position: absolute; right: 4%; bottom: 12%; width: 60%; height: 36%; border-radius: 50%; background: #f5f0e7",
              )}
            ></div>
            <p
              style={css(
                "position: relative; margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 22px; line-height: 1.2; text-align: center; color: #7a2430",
              )}
            >
              Where readers spend their time
            </p>
            <div
              style={css(
                "position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%",
              )}
            >
              <div
                style={css(
                  "flex: none; width: 44%; aspect-ratio: 5 / 2; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                24symbols logo
              </div>
            </div>
            <div
              style={css(
                "position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%",
              )}
            >
              <div
                style={css(
                  "flex: none; width: 27%; aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                Amazon logo
              </div>
              <div
                style={css(
                  "flex: none; width: 27%; aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                Kobo logo
              </div>
              <div
                style={css(
                  "flex: none; width: 27%; aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                Google Play Books logo
              </div>
            </div>
            <div
              style={css(
                "position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%",
              )}
            >
              <div
                style={css(
                  "flex: none; width: 28.5%; aspect-ratio: 5 / 2; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                bibliotheca logo
              </div>
              <div
                style={css(
                  "flex: none; width: 28.5%; aspect-ratio: 5 / 2; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                OverDrive logo
              </div>
              <div
                style={css(
                  "flex: none; width: 28.5%; aspect-ratio: 5 / 2; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                ODILO logo
              </div>
            </div>
            <div
              style={css(
                "position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%",
              )}
            >
              <div
                style={css(
                  "flex: none; width: 27%; aspect-ratio: 1 / 1; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                Apple Books logo
              </div>
              <div
                style={css(
                  "flex: none; width: 44%; aspect-ratio: 5 / 2; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 6px; background: #ffffff; border: 1px solid #d8cfbc; border-radius: 8px; box-shadow: 0 6px 14px rgba(27, 36, 51, 0.08); font-size: 11.5px; line-height: 1.25; text-align: center; color: #6b6252",
                )}
              >
                {"Barnes & Noble logo"}
              </div>
            </div>
          </div>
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
            Marketing activities you can choose from
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Choose the activities that suit your book and your budget. We plan them around your launch.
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
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <rect x="37" y="28" width="92" height="92" fill="#000000" opacity="0.35" />
                <rect x="34" y="24" width="92" height="92" fill="#fbf7ee" />
                <rect x="34" y="24" width="92" height="18" fill="#7a2430" />
                <rect x="46" y="31" width="30" height="4" rx="2.0" fill="#fbf7ee" />
                <circle cx="48" cy="56" r="3.2" fill="#cfc6b2" />
                <circle cx="64" cy="56" r="3.2" fill="#cfc6b2" />
                <circle cx="80" cy="56" r="3.2" fill="#cfc6b2" />
                <circle cx="96" cy="56" r="3.2" fill="#cfc6b2" />
                <circle cx="112" cy="56" r="3.2" fill="#cfc6b2" />
                <circle cx="48" cy="70" r="3.2" fill="#cfc6b2" />
                <circle cx="64" cy="70" r="3.2" fill="#cfc6b2" />
                <circle cx="80" cy="70" r="3.2" fill="#cfc6b2" />
                <circle cx="96" cy="70" r="3.2" fill="#cfc6b2" />
                <circle cx="112" cy="70" r="3.2" fill="#cfc6b2" />
                <circle cx="48" cy="84" r="3.2" fill="#cfc6b2" />
                <circle cx="64" cy="84" r="3.2" fill="#cfc6b2" />
                <circle cx="80" cy="84" r="3.2" fill="#cfc6b2" />
                <circle cx="112" cy="84" r="3.2" fill="#cfc6b2" />
                <circle cx="48" cy="98" r="3.2" fill="#cfc6b2" />
                <circle cx="64" cy="98" r="3.2" fill="#cfc6b2" />
                <circle cx="80" cy="98" r="3.2" fill="#cfc6b2" />
                <circle cx="96" cy="98" r="3.2" fill="#cfc6b2" />
                <circle cx="112" cy="98" r="3.2" fill="#cfc6b2" />
                <circle cx="96" cy="84" r="6.5" fill="#7a2430" />
                <circle cx="96" cy="84" r="10" fill="none" stroke="#7a2430" strokeWidth="1" />
                <line x1="150" y1="70" x2="286" y2="70" stroke="#e3c9a0" strokeWidth="1.2" />
                <circle cx="160" cy="70" r="4" fill="#fbf7ee" />
                <rect x="148" y="83" width="24" height="3" rx="1.5" fill="#8a7f6a" />
                <rect x="153" y="90" width="14" height="3" rx="1.5" fill="#8a7f6a" />
                <circle cx="200" cy="70" r="4" fill="#fbf7ee" />
                <rect x="188" y="83" width="24" height="3" rx="1.5" fill="#8a7f6a" />
                <rect x="193" y="90" width="14" height="3" rx="1.5" fill="#8a7f6a" />
                <circle cx="240" cy="70" r="4" fill="#fbf7ee" />
                <rect x="228" y="83" width="24" height="3" rx="1.5" fill="#8a7f6a" />
                <rect x="233" y="90" width="14" height="3" rx="1.5" fill="#8a7f6a" />
                <line x1="286" y1="70" x2="286" y2="40" stroke="#e3c9a0" strokeWidth="1.2" />
                <path d="M286 40 L304 46.5 L286 53 Z" fill="#c9a35a" />
                <circle cx="286" cy="70" r="6.5" fill="#c9a35a" />
                <circle cx="286" cy="70" r="10" fill="none" stroke="#e3c9a0" strokeWidth="1" />
                <rect x="270" y="87" width="32" height="3" rx="1.5" fill="#e3c9a0" />
                <rect x="277" y="94" width="18" height="3" rx="1.5" fill="#e3c9a0" />
              </svg>{" "}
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
                Launch and Promotion Campaigns
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A launch plan shaped by your goals and timeline, and promotional campaigns for books already
                on sale.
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
                Your release has a plan behind it, not a single announcement.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <rect x="39" y="26" width="170" height="98" fill="#000000" opacity="0.35" />
                <rect x="36" y="22" width="170" height="98" fill="#fbf7ee" />
                <rect x="36" y="22" width="170" height="14" fill="#e4d9c2" />
                <circle cx="45" cy="29" r="2.2" fill="#b9ad95" />
                <circle cx="53" cy="29" r="2.2" fill="#b9ad95" />
                <circle cx="61" cy="29" r="2.2" fill="#b9ad95" />
                <circle cx="66" cy="66" r="15" fill="#7a2430" />
                <circle cx="66" cy="62.5" r="4.8" fill="#fbf7ee" />
                <path d="M56.8 77.0 Q66 63.7 75.2 77.0 Z" fill="#fbf7ee" />
                <rect x="92" y="54" width="72" height="6" rx="3.0" fill="#1b2433" />
                <rect x="92" y="67" width="98" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="92" y="75" width="78" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="92" y="88" width="46" height="13" rx="2" fill="#7a2430" />
                <rect x="209" y="48" width="84" height="82" fill="#000000" opacity="0.35" />
                <rect x="206" y="44" width="84" height="82" fill="#fbf7ee" />
                <circle cx="248" cy="68" r="12" fill="#7a2430" />
                <circle cx="248" cy="65.2" r="3.9" fill="#fbf7ee" />
                <path d="M240.6 76.8 Q248 66.2 255.4 76.8 Z" fill="#fbf7ee" />
                <rect x="226" y="90" width="44" height="5" rx="2.5" fill="#1b2433" />
                <rect x="230" y="100" width="36" height="3" rx="1.5" fill="#cfc6b2" />
                <rect
                  x="232"
                  y="109"
                  width="32"
                  height="9"
                  rx="4.5"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="1"
                />
              </svg>{" "}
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
                Author Branding
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A consistent author identity and a professional presence online, from your author website to
                your profiles.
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
                Readers who look you up find the same author everywhere.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <rect
                  x="46"
                  y="11"
                  width="64"
                  height="118"
                  rx="9"
                  fill="#2b3548"
                  stroke="#e3c9a0"
                  strokeWidth="1"
                />
                <rect x="51" y="19" width="54" height="101" rx="2" fill="#fbf7ee" />
                <circle cx="60" cy="29" r="4" fill="#7a2430" />
                <rect x="68" y="27" width="26" height="3.5" rx="1.8" fill="#1b2433" />
                <rect x="51" y="37" width="54" height="40" fill="#d8ceb6" />
                <circle cx="93" cy="47" r="3.5" fill="#c9a35a" />
                <path d="M51 77 L68 55 L79 67 L88 59 L105 77 Z" fill="#7a2430" opacity="0.85" />
                <path d="M60 92 L55 87 A3 3 0 0 1 60 83.5 A3 3 0 0 1 65 87 Z" fill="#7a2430" />
                <rect x="57" y="99" width="42" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="57" y="106" width="30" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="137" y="26" width="150" height="44" fill="#000000" opacity="0.35" />
                <rect x="134" y="22" width="150" height="44" fill="#fbf7ee" />
                <rect x="146" y="33" width="84" height="5" rx="2.5" fill="#1b2433" />
                <rect x="146" y="45" width="126" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="146" y="53" width="96" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="137" y="82" width="150" height="44" fill="#000000" opacity="0.35" />
                <rect x="134" y="78" width="150" height="44" fill="#fbf7ee" />
                <rect x="144" y="87" width="26" height="26" fill="#d8ceb6" />
                <path d="M157 95.5 L161.5 100 L157 104.5 L152.5 100 Z" fill="#7a2430" />
                <rect x="178" y="89" width="70" height="5" rx="2.5" fill="#1b2433" />
                <rect x="178" y="100" width="94" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="178" y="108" width="64" height="3" rx="1.5" fill="#cfc6b2" />
              </svg>{" "}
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
                Social Media and Content
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Posts, articles and author-focused content created for the platforms that suit your book.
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
                You have material ready to use instead of a blank page.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <rect x="33" y="24" width="264" height="100" fill="#000000" opacity="0.35" />
                <rect x="30" y="20" width="264" height="100" fill="#fbf7ee" />
                <rect x="44" y="32" width="52" height="76" fill="#7a2430" />
                <rect x="52" y="46" width="36" height="4" rx="2.0" fill="#fbf7ee" />
                <rect x="56" y="54" width="28" height="3" rx="1.5" fill="#fbf7ee" />
                <path d="M70 69.5 L73.5 73 L70 76.5 L66.5 73 Z" fill="#c9a35a" />
                <rect x="58" y="94" width="24" height="2.5" rx="1.2" fill="#e3c9a0" />
                <rect x="112" y="36" width="126" height="7" rx="3.5" fill="#1b2433" />
                <rect x="112" y="49" width="64" height="3.5" rx="1.8" fill="#8a7f6a" />
                <rect x="112" y="62" width="164" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="112" y="70" width="164" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="112" y="78" width="118" height="3" rx="1.5" fill="#cfc6b2" />
                <rect
                  x="105"
                  y="28"
                  width="179"
                  height="58"
                  fill="none"
                  stroke="#7a2430"
                  strokeWidth="0.9"
                  strokeDasharray="3 2.5"
                />
                <rect
                  x="112"
                  y="94"
                  width="40"
                  height="12"
                  rx="6"
                  fill="none"
                  stroke="#cfc6b2"
                  strokeWidth="1"
                />
                <rect
                  x="158"
                  y="94"
                  width="52"
                  height="12"
                  rx="6"
                  fill="none"
                  stroke="#cfc6b2"
                  strokeWidth="1"
                />
                <rect x="228" y="92" width="54" height="16" rx="2" fill="#c9a35a" />
              </svg>{" "}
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
                Amazon Listing Support
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Help improving how your book is presented on Amazon, and advice on suitable promotional
                options on the platform.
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
                Readers who land on your listing see the book at its best.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <path d="M84 66 L162 20 L240 66 Z" fill="#d6c9af" />
                <rect x="107" y="20" width="116" height="86" fill="#000000" opacity="0.35" />
                <rect x="104" y="16" width="116" height="86" fill="#fbf7ee" />
                <rect x="114" y="26" width="96" height="9" fill="#7a2430" />
                <rect x="114" y="43" width="60" height="5" rx="2.5" fill="#1b2433" />
                <rect x="114" y="55" width="96" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="114" y="62" width="96" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="87" y="70" width="156" height="62" fill="#000000" opacity="0.35" />
                <rect x="84" y="66" width="156" height="62" fill="#efe6d4" />
                <path d="M84 66 L162 106 L240 66" fill="none" stroke="#cbbd9f" strokeWidth="1.2" />
                <path d="M84 128 L142 96 M240 128 L182 96" fill="none" stroke="#cbbd9f" strokeWidth="1.2" />
              </svg>{" "}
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
                Email Marketing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Newsletters and email campaigns that keep you in touch with your readers.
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
                You can reach your readers directly whenever you have news.
              </p>
            </div>
            <div
              style={css(
                "display: flex; flex-direction: column; padding: 32px 30px; border-right: 1px solid #d8cfbc; border-bottom: 1px solid #d8cfbc",
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 324 140"
                style={css(
                  "display: block; flex: none; width: 100%; height: auto; margin: 0 0 24px; border-radius: 2px; background: #1b2433",
                )}
              >
                <rect x="51" y="32" width="58" height="84" fill="#000000" opacity="0.35" />
                <rect x="106" y="31" width="4" height="78" fill="#fbf7ee" />
                <rect x="48" y="28" width="58" height="84" fill="#7a2430" />
                <rect x="58" y="44" width="38" height="4" rx="2.0" fill="#fbf7ee" />
                <rect x="62" y="52" width="30" height="3" rx="1.5" fill="#fbf7ee" />
                <path d="M77 68.5 L80.5 72 L77 75.5 L73.5 72 Z" fill="#c9a35a" />
                <rect x="65" y="96" width="24" height="2.5" rx="1.2" fill="#e3c9a0" />
                <path
                  d="M116 70 C152 70 158 36 194 36 M116 70 L224 70 M116 70 C152 70 158 104 194 104"
                  fill="none"
                  stroke="#e3c9a0"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />
                <circle cx="208" cy="36" r="13" fill="#fbf7ee" />
                <circle cx="208" cy="33.0" r="4.2" fill="#8a7f6a" />
                <path d="M200.0 45.5 Q208 34.0 216.0 45.5 Z" fill="#8a7f6a" />
                <circle cx="238" cy="70" r="13" fill="#fbf7ee" />
                <circle cx="238" cy="67.0" r="4.2" fill="#8a7f6a" />
                <path d="M230.0 79.5 Q238 68.0 246.0 79.5 Z" fill="#8a7f6a" />
                <circle cx="208" cy="104" r="13" fill="#fbf7ee" />
                <circle cx="208" cy="101.0" r="4.2" fill="#8a7f6a" />
                <path d="M200.0 113.5 Q208 102.0 216.0 113.5 Z" fill="#8a7f6a" />
                <path
                  d="M262 56 H296 A4 4 0 0 1 300 60 V78 A4 4 0 0 1 296 82 H262 A4 4 0 0 1 258 78 V74 L252 70 L258 66 V60 A4 4 0 0 1 262 56 Z"
                  fill="#fbf7ee"
                />
                <rect x="265" y="64" width="28" height="3" rx="1.5" fill="#cfc6b2" />
                <rect x="265" y="71" width="18" height="3" rx="1.5" fill="#cfc6b2" />
              </svg>{" "}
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
                Book Review Outreach
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Ethical outreach to relevant reviewers and reading communities, with no guaranteed reviews.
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
                Your book is put in front of people who review books like it.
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
            Your next step
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            Not sure which activities your book needs?
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Share your book, your goals and your budget. We will recommend the activities that fit and set
            them out in a written quote.
          </p>
          <div style={css("display: flex; justify-content: center; margin-top: 32px")}>
            <a
              href="#quote"
              className="btn"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Get a Written Quote
            </a>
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
          What your marketing has to work with
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          Marketing sends readers to your book. These services shape what they find.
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
              Book Cover Design
            </h3>
            <p style={css("margin: 0 0 10px")}>A cover designed for your genre and your readers.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The cover is the first thing any campaign shows.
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
              Publishing
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Your book set up for sale, with its description, categories and keywords.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The listing is where your marketing sends people.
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
              Distribution
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Making your book available through suitable retail channels.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Readers can only buy the book where it is listed.
            </p>
            <Link
              href="/book-distribution-services/"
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
              Another format gives you another way to reach readers.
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
            How we market your book
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. You approve the plan and the content before anything goes out.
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
                Book and Audience Assessment
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We look at your book, your goals and who your readers are likely to be.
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
                Positioning
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We agree how to present you and your book to that audience.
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
                Marketing Plan
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We choose the channels and activities with you and set them out in a plan, with a written
                quote.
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
                Content and Campaigns
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We create the content and campaign materials, and you approve them before they are used.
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
                Promotion
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We carry out the agreed activities around your launch or your chosen dates.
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
                Monitoring and Reporting
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We track what is happening and report it to you plainly, including what is not working.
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
              Discuss Your Launch
            </a>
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
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.93)")}></div>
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
            Marketing without the empty promises
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            Book marketing attracts big claims. These are the commitments we are willing to make.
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
                No guaranteed outcomes
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                We do not promise sales, rankings or reviews. We commit to the work, the plan and the
                reporting.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Built around your book
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                No formula fits every title, so we start from your book, your readers and your goals.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Channels chosen with you
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                You decide which activities suit your book and your budget.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                You approve what goes out
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Content and campaigns are shown to you before they are published in your name.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Honest reporting
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                You see what was done and what happened, in plain language.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Ethical review outreach
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Reviewers are approached openly, and their opinions are their own.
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
              Who book marketing is for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              A book can be promoted before launch, at launch or years afterwards. Marketing suits authors at
              any of those points.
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
                  Authors planning a book launch
                </span>{" "}
                who want a plan before release day.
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
                  Authors with a book already on sale
                </span>{" "}
                that has not yet found its readers.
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
                  Business authors
                </span>{" "}
                building a personal brand.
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
                  Fiction authors
                </span>{" "}
                growing a readership.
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
                  Authors starting a newsletter
                </span>{" "}
                to stay in touch with readers.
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
                  Authors refreshing an older title
                </span>{" "}
                with a new push.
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
              Questions authors ask about book marketing
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>When should I start marketing my book?</span>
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
                Earlier than most authors expect. Planning before publication gives you time to define your
                audience, prepare content and build interest ahead of release. A book that is already on sale
                can still be marketed.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you help with my book launch?</span>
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
                Yes. We build a launch plan around your goals and timeline and create the campaign content for
                it.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you run social media promotion?</span>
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
                Yes. We create content and campaigns for the social platforms that suit your book and your
                readers.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you help improve my Amazon listing?</span>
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
                Yes. We help improve how your book is presented on Amazon and advise on suitable promotional
                options on the platform.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you guarantee book sales or reviews?</span>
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
                No. Nobody can do that truthfully. We plan and carry out the marketing and report on what
                happens, but readers and reviewers make their own decisions.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>How much does book marketing cost?</span>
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
                It depends on the activities you choose and how long the campaign runs. You receive a written
                quote before you commit to anything.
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
                Your book deserves to be found.
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Tell us about your book, your readers and your launch date, if you have one. We will come back
                with a plan and a written quote.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Build Your Strategy
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
