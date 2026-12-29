// Generated from the page design "book-cover-design-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookCoverDesignPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Book Cover Design Services · eBook, paperback and hardcover · You approve the final artwork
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
              Book Cover Design Services
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book cover design that works on a shelf, a screen and a{" "}
              <em style={css("font-style: italic")}>thumbnail</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We study your genre, design concepts for you to review and refine the one you choose. You
              approve the final artwork before any print or eBook files are prepared.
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
                See What We Design
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              {"Fiction · Nonfiction · Children's · Memoir & Biography · Series"}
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
                  defaultValue="Cover Design"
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
            Your cover speaks before your first line does
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            Before anyone reads your description or your opening page, they see the cover. In a few seconds it
            has to tell them what kind of book this is, how it will feel and whether it was made with care.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            That is a design problem with rules. Every genre has its own conventions for type, colour and
            imagery, and readers use them to find the books they want. We design within those conventions so
            your book is recognised, then look for the detail that sets it apart.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            You are part of the process throughout. You brief us, review the concepts, give feedback and
            approve the final artwork before any files are prepared.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Discuss Your Cover
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <Img
            name="books-backdrop"
            alt="Rows of book spines on a warmly lit bookshelf"
            style={css(
              "display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 0% center",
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
            Covers for every kind of book and every edition
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Each kind of book has its own visual language. We design in the one yours uses.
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
                Fiction Book Covers
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Covers for romance, fantasy, thriller, mystery, historical and literary fiction, each designed
                to the conventions of its genre.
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
                Readers of your genre recognise the book as one for them.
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
                Nonfiction Book Covers
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Clear, confident covers for business, self-help, educational and informational books.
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
                The title and the promise of the book read at a glance.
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
                Memoir and Biography Covers
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Personal concepts built around the life, the period and the tone of the story.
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
                The cover reflects the person the book is about.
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
                {"Children's Book Covers"}
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Colourful, engaging covers suited to the age of the reader.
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
                It appeals to the child and to the adult choosing the book.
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
                eBook, Paperback and Hardcover Covers
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A digital cover for online retail, and complete print layouts with front, spine and back for
                paperback and hardcover.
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
                Every edition you publish has the cover file it needs.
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
                Book Series Design
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A consistent visual identity across several titles, with room for each book to stand on its
                own.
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
                Readers can spot the next book in your series.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={css("background: #ede4d2; border-bottom: 1px solid #d8cfbc")}>
        <div
          style={css("max-width: 1400px; margin: 0 auto; padding: 76px 24px 80px; box-sizing: border-box")}
        >
          <p
            style={css(
              "margin: 0 0 14px; font-size: 14px; letter-spacing: 2.52px; text-transform: uppercase; color: #7a2430; text-align: center",
            )}
          >
            The 7 essentials
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            What makes a professional cover
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 760px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            A cover works when all 7 work together, on a shelf, on a screen and as a thumbnail.
          </p>
          <ul
            className="cv-list"
            style={css(
              "list-style: none; margin: 32px auto 0; padding: 16px 0; max-width: 1152px; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 16px; border-top: 1px solid #cdc2aa; border-bottom: 1px solid #cdc2aa; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.4; color: #1b2433",
            )}
          >
            <li style={css("display: flex; align-items: center")}>Typography</li>
            <li style={css("display: flex; align-items: center")}>Contrast</li>
            <li style={css("display: flex; align-items: center")}>Readability</li>
            <li style={css("display: flex; align-items: center")}>Image quality</li>
            <li style={css("display: flex; align-items: center")}>Visual hierarchy</li>
            <li style={css("display: flex; align-items: center")}>Genre alignment</li>
            <li style={css("display: flex; align-items: center")}>Print specifications</li>
          </ul>
          <div className="covers" style={css("margin-top: 44px")}>
            <div>
              <Img
                name="cover-a-thousand-little-moments"
                alt="Book cover of “A Thousand Little Moments”, Romance"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                A Thousand Little Moments
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Romance
              </p>
            </div>
            <div>
              <Img
                name="cover-behind-closed-doors"
                alt={"Book cover of “Behind Closed Doors”, Mystery & Thriller"}
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                Behind Closed Doors
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                {"Mystery & Thriller"}
              </p>
            </div>
            <div>
              <Img
                name="cover-the-kingdom-of-forgotten-stars"
                alt="Book cover of “The Kingdom of Forgotten Stars”, Fantasy"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                The Kingdom of Forgotten Stars
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Fantasy
              </p>
            </div>
            <div>
              <Img
                name="cover-beyond-the-last-horizon"
                alt="Book cover of “Beyond the Last Horizon”, Science Fiction"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                Beyond the Last Horizon
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Science Fiction
              </p>
            </div>
            <div>
              <Img
                name="cover-the-house-beneath-the-silence"
                alt="Book cover of “The House Beneath the Silence”, Horror"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                The House Beneath the Silence
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Horror
              </p>
            </div>
            <div>
              <Img
                name="cover-the-power-of-starting-again"
                alt="Book cover of “The Power of Starting Again”, Self-Help"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                The Power of Starting Again
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Self-Help
              </p>
            </div>
            <div>
              <Img
                name="cover-a-life-beyond-limits"
                alt={"Book cover of “A Life Beyond Limits”, Biography & Memoir"}
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                A Life Beyond Limits
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                {"Biography & Memoir"}
              </p>
            </div>
            <div>
              <Img
                name="cover-the-little-fox-and-the-secret-forest"
                alt="Book cover of “The Little Fox and the Secret Forest”, Children’s Fiction"
                style={css(
                  "display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: 2px; box-shadow: 0 14px 28px rgba(27, 36, 51, 0.26)",
                )}
              />
              <p
                style={css(
                  "margin: 18px 0 6px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 19px; line-height: 1.2; color: #1b2433",
                )}
              >
                The Little Fox and the Secret Forest
              </p>
              <p
                style={css(
                  "margin: 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: #7a2430",
                )}
              >
                Children’s Fiction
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
          Where the cover meets the rest of the book
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          These services use or shape the cover. Each can be taken separately.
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
              {"Formatting & Typesetting"}
            </h3>
            <p style={css("margin: 0 0 10px")}>
              The inside of the book, typeset for print and built as an eBook.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Your final page count sets the spine width, so the cover and the interior are finished together.
            </p>
            <Link
              href="/book-formatting-typesetting-services/"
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
              Paperback, hardcover and illustrated editions, printed in short or long runs.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              {"Print covers are prepared to the printer's specifications."}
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
              Setup and submission of your book on the platforms you choose.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Each platform has its own cover requirements, and the files are prepared to match.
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
            <p style={css("margin: 0 0 10px")}>A launch plan, an author website and review outreach.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Your cover becomes the face of the launch, so it is best settled first.
            </p>
            <Link
              href="/book-marketing-services/"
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
            How we design your cover
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. You review the concepts and approve the final artwork.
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
                Brief and Genre Review
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You tell us about your book, your readers and any covers you admire. We look at what is
                working in your genre.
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
                Visual Research
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We gather references for type, colour and imagery and agree a direction with you.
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
                Concepts
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We design cover concepts and send them to you for review.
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
                Design
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We develop the concept you choose into a finished front cover.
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
                Feedback and Revisions
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You tell us what to change, and we refine the design with you.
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
                Once you approve the artwork, we prepare the print and digital files for the editions you are
                publishing.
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
              Start Your Cover Design
            </a>
          </div>
        </div>
      </section>
      <section style={css("position: relative; overflow: hidden; background: #1b2433; color: #fbf7ee")}>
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
            Designed for your readers, approved by you
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            A cover is a business decision as much as an artistic one. This is how we approach it.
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
                Genre comes first
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                We study what readers of your category expect before we design anything.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Legible at any size
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Type and layout are designed to stay readable at thumbnail size, where many readers first see
                a book.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                You approve the artwork
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                You review the concepts, guide the revisions and sign off the final design.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Files for every edition
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Print and digital files are prepared for the formats you are publishing.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Scope in writing
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                What the cover work includes is set out in a written quote before it begins.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Cover and interior together
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The same team can typeset your interior, so the inside of the book matches the outside.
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
              Who cover design is for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Cover design suits any author preparing to publish, and any author whose current cover is not
              doing its job.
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
                  Romance, fantasy and thriller authors
                </span>{" "}
                whose readers shop by genre.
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
                  Memoir and biography writers
                </span>{" "}
                with a personal story to present.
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
                  Business and self-help authors
                </span>{" "}
                who need a clear, confident look.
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
                writing for young readers.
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
                  Educational and academic authors
                </span>{" "}
                who need clarity above all.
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
                  Authors launching a series
                </span>{" "}
                who need a consistent look across titles.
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
              Questions authors ask about cover design
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can I share covers and ideas I like?</span>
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
                Yes. Your brief can include covers you admire, colours, imagery and anything you want to
                avoid. It gives us a clearer starting point.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you design the spine and back cover too?</span>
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
                Yes. For paperback and hardcover we design the complete layout: front, spine and back.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will I receive a cover for my eBook?</span>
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
                Yes, if your book is being published as an eBook. Digital covers are prepared for online
                retail, separately from the print layout.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Are the files ready for Amazon KDP?</span>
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
                We prepare your cover files to the specifications of the platform you publish on, including
                Amazon KDP. The spine width of a print cover depends on your final page count, so the print
                file is completed once the interior is set.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you redesign the cover of a published book?</span>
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
                Yes. Tell us which formats the book is already available in, so the new files match each
                edition.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>How much does a cover cost, and how long does it take?</span>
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
                Both depend on the editions you need and the kind of artwork the cover calls for. You receive
                a written quote before you commit to anything.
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
                Give your book the cover it deserves.
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Tell us about your book, your genre and the editions you plan to publish. We will come back
                with a written quote for the cover.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
