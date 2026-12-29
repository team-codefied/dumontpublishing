// Generated from the page design "book-editing-proofreading-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookEditingPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        {
          "Editing & Proofreading Services · Developmental edit to final proofread · You decide which changes to keep"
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
              {"Book Editing & Proofreading Services"}
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book editing and proofreading, from the big picture to the{" "}
              <em style={css("font-style: italic")}>last comma</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We assess your manuscript, recommend the level of editing it needs and work through it in order:
              structure, then sentences, then errors. You review the changes and decide which to keep.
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
                Compare the Levels of Editing
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Developmental · Structural · Line Editing · Copyediting · Proofreading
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
                  defaultValue={"Editing & Proofreading"}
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
            The right edit depends on where your manuscript is
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            A first draft with a sagging middle needs something very different from a polished manuscript with
            a few stray typos. Choosing the wrong level of editing costs money, and skipping the right one
            shows in the finished book.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            That is why we start with an assessment. We review your manuscript, tell you plainly what it needs
            and confirm the scope with you before any editing begins.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            The work then moves in order, from structure to sentences to the final proofread, so nothing is
            polished that may later be cut. You see the changes at each stage and decide which suggestions to
            keep.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Find the Right Edit
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <Img
            name="open-book"
            alt="An open book suspended between tall shelves in a dimly lit bookshop"
            style={css(
              "display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 62%",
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
            6 kinds of editing, each with a different job
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            You rarely need all of them. Your written quote names the ones your manuscript needs.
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
                Developmental Editing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We look at the whole book: its structure, argument or plot, characters and pacing, and tell
                you what is working and what is not.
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
                You fix the big problems before time is spent on sentences.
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
                Structural Editing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We reorganise chapters and sections so the order makes sense and each part leads to the next.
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
                The book becomes easier to follow from start to finish.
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
                Line Editing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We work through the manuscript sentence by sentence, tightening word choice, rhythm and tone.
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
                Your writing reads more clearly and still sounds like you.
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
                Copyediting
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We correct grammar, spelling and punctuation, and make names, terms and style consistent
                throughout.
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
                Fewer small mistakes stand between your reader and the book.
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
                Proofreading
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                A final check of the finished text for remaining typos, formatting slips and language errors.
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
                You publish knowing the text has had a last, careful check.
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
                Nonfiction and Educational Editing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                For informative and research-based books, we check that explanations are clear, material is
                well organised and terms are used consistently.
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
                Readers can learn from the book without working to decode it.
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
            Know the difference
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            Editing or proofreading?
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            They are 2 different jobs, done at 2 different stages of the same manuscript. Our assessment tells
            you which one your book is ready for.
          </p>
          <div className="ep" style={css("margin-top: 48px")}>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <div
                role="img"
                aria-label="A manuscript page marked up by an editor. Two words are replaced, a sentence is cut and a paragraph is marked to move up."
                className="ep-panel"
                style={css(
                  "position: relative; height: 280px; overflow: hidden; background: #1b2433; box-sizing: border-box",
                )}
              >
                <div
                  aria-hidden="true"
                  style={css(
                    "position: absolute; left: 54px; right: 28px; top: 26px; height: 420px; background: #e4d9c2; transform: rotate(2.2deg); border-radius: 1px",
                  )}
                ></div>
                <div
                  aria-hidden="true"
                  style={css(
                    "position: relative; min-height: 420px; padding: 24px 26px 0 30px; box-sizing: border-box; background: #fbf7ee; border-radius: 1px; transform: rotate(-1.1deg); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42); font-size: 14.5px; line-height: 2; color: #2a2f3a",
                  )}
                >
                  <div
                    style={css(
                      "position: absolute; top: 0; bottom: 0; right: 142px; width: 1px; background: rgba(122, 36, 48, 0.24)",
                    )}
                  ></div>
                  <div
                    style={css(
                      "display: flex; justify-content: space-between; font-size: 10.5px; line-height: 1.4; letter-spacing: 1.8px; text-transform: uppercase; color: #8a7f6a",
                    )}
                  >
                    <span>Chapter 3</span>
                    <span>Draft 2</span>
                  </div>
                  <div className="ep-sheet" style={css("margin-top: 16px")}>
                    <p style={css("margin: 0")}>
                      The{" "}
                      <span style={css("position: relative; white-space: nowrap")}>
                        <span
                          style={css(
                            "text-decoration: line-through; text-decoration-color: #7a2430; text-decoration-thickness: 1.5px",
                          )}
                        >
                          big old
                        </span>
                        <span
                          style={css(
                            "position: absolute; left: -2px; bottom: 1.1em; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 16px; line-height: 1; color: #7a2430; white-space: nowrap",
                          )}
                        >
                          narrow
                        </span>
                      </span>{" "}
                      house had stood empty for years.{" "}
                      <span
                        style={css(
                          "text-decoration: line-through; text-decoration-color: #7a2430; text-decoration-thickness: 1.5px",
                        )}
                      >
                        Nobody in the village could say why.
                      </span>{" "}
                      My grandmother kept the key in a tin on the shelf.
                    </p>
                    <p
                      className="ep-note"
                      style={css(
                        "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 15px; line-height: 1.2; color: #7a2430; padding-top: 36px",
                      )}
                    >
                      Cut. We learn this later.
                    </p>
                    <p
                      style={css("margin: 8px 0 0 -12px; padding-left: 10px; border-left: 2px solid #7a2430")}
                    >
                      It was my brother who found the letters, the summer the river ran dry.
                    </p>
                    <p
                      className="ep-note"
                      style={css(
                        "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 15px; line-height: 1.2; color: #7a2430; padding-top: 14px",
                      )}
                    >
                      <svg
                        width="11"
                        height="14"
                        viewBox="0 0 11 14"
                        fill="none"
                        stroke="#7a2430"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={css("margin-right: 5px; vertical-align: -1px")}
                      >
                        <path d="M5.5 13 V1.5 M1.5 5.5 L5.5 1.5 L9.5 5.5" />
                      </svg>
                      Move up. Open the chapter here.
                    </p>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  width="200"
                  height="16"
                  viewBox="0 0 200 16"
                  style={css(
                    "position: absolute; right: 14px; bottom: 30px; transform: rotate(-27deg); filter: drop-shadow(0 6px 5px rgba(0, 0, 0, 0.4))",
                  )}
                >
                  <rect x="0" y="2" width="15" height="12" rx="3" fill="#d9a79e" />
                  <rect x="15" y="2" width="13" height="12" fill="#c9a35a" />
                  <rect x="28" y="2" width="134" height="12" fill="#7a2430" />
                  <rect x="28" y="5.5" width="134" height="3" fill="#93404c" />
                  <path d="M162 2 L190 8 L162 14 Z" fill="#e9d2a9" />
                  <path d="M181 6.1 L190 8 L181 9.9 Z" fill="#7a2430" />
                </svg>
              </div>
              <div style={css("padding: 28px 34px 32px")}>
                <p
                  style={css(
                    "margin: 0 0 8px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  First, while the text can still change
                </p>
                <h3
                  style={css(
                    "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 32px; line-height: 1.15; color: #1b2433",
                  )}
                >
                  Editing
                </h3>
                <p style={css("margin: 0; color: #3d4350")}>
                  Improves the content and the language. It can change structure, paragraphs and sentences,
                  and it happens while the text is still open to revision.
                </p>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <div
                role="img"
                aria-label="A typeset proof page checked by a proofreader. A repeated word is struck out, a misspelled word is circled and a missing paragraph indent is marked."
                className="ep-panel"
                style={css(
                  "position: relative; height: 280px; overflow: hidden; background: #1b2433; box-sizing: border-box",
                )}
              >
                <div
                  aria-hidden="true"
                  style={css(
                    "position: absolute; left: 28px; right: 54px; top: 26px; height: 420px; background: #e4d9c2; transform: rotate(-2deg); border-radius: 1px",
                  )}
                ></div>
                <div
                  aria-hidden="true"
                  style={css(
                    "position: relative; min-height: 420px; padding: 24px 26px 0 30px; box-sizing: border-box; background: #fbf7ee; border-radius: 1px; transform: rotate(0.9deg); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42); font-size: 14.5px; line-height: 1.72; color: #2a2f3a",
                  )}
                >
                  <div
                    style={css(
                      "display: flex; justify-content: space-between; font-size: 10.5px; line-height: 1.4; letter-spacing: 1.8px; text-transform: uppercase; color: #8a7f6a",
                    )}
                  >
                    <span>Chapter 3</span>
                    <span>Final proof</span>
                  </div>
                  <div className="ep-sheet" style={css("margin-top: 18px")}>
                    <p style={css("margin: 0; text-align: justify")}>
                      It was my brother who found the{" "}
                      <span
                        style={css(
                          "text-decoration: line-through; text-decoration-color: #7a2430; text-decoration-thickness: 1.5px",
                        )}
                      >
                        the
                      </span>{" "}
                      letters, the summer the river ran dry.
                    </p>
                    <p
                      className="ep-note"
                      style={css(
                        "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 15px; line-height: 1.2; color: #7a2430; padding-top: 4px",
                      )}
                    >
                      delete
                    </p>
                    <p style={css("margin: 0; text-align: justify")}>
                      <span
                        style={css(
                          "display: inline-block; width: 9px; height: 11px; margin-right: 4px; border-left: 1.5px solid #7a2430; border-top: 1.5px solid #7a2430; vertical-align: -1px",
                        )}
                      ></span>
                      The narrow house had stood{" "}
                      <span
                        style={css(
                          "padding: 1px 5px; margin: 0 -5px; border: 1.5px solid #7a2430; border-radius: 50%",
                        )}
                      >
                        emtpy
                      </span>{" "}
                      for years. My grandmother kept the key in a tin on the shelf.
                    </p>
                    <p
                      className="ep-note"
                      style={css(
                        "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 15px; line-height: 1.2; color: #7a2430; padding-top: 4px",
                      )}
                    >
                      indent
                      <br />
                      empty
                    </p>
                    <p style={css("margin: 0; text-indent: 1.4em; text-align: justify")}>
                      She never spoke about it, and we knew better than to ask.
                    </p>
                    <p
                      className="ep-note"
                      style={css(
                        "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 15px; line-height: 1.2; color: #7a2430",
                      )}
                    ></p>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  width="200"
                  height="16"
                  viewBox="0 0 200 16"
                  style={css(
                    "position: absolute; left: 22px; bottom: 16px; transform: rotate(8deg); filter: drop-shadow(0 6px 5px rgba(0, 0, 0, 0.4))",
                  )}
                >
                  <rect x="0" y="2" width="15" height="12" rx="3" fill="#d9a79e" />
                  <rect x="15" y="2" width="13" height="12" fill="#c9a35a" />
                  <rect x="28" y="2" width="134" height="12" fill="#7a2430" />
                  <rect x="28" y="5.5" width="134" height="3" fill="#93404c" />
                  <path d="M162 2 L190 8 L162 14 Z" fill="#e9d2a9" />
                  <path d="M181 6.1 L190 8 L181 9.9 Z" fill="#7a2430" />
                </svg>
              </div>
              <div style={css("padding: 28px 34px 32px")}>
                <p
                  style={css(
                    "margin: 0 0 8px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Last, once the text is final
                </p>
                <h3
                  style={css(
                    "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 32px; line-height: 1.15; color: #1b2433",
                  )}
                >
                  Proofreading
                </h3>
                <p style={css("margin: 0; color: #3d4350")}>
                  Comes last. It is the final review of a finished text, and catches the typos, formatting
                  slips and language errors that remain.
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
          {"Where editing sits in your book's journey"}
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          Editing sits between writing and production. Each of these can be taken separately.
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
              Book Writing
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Help completing a draft, or writing the book from your notes.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              If the manuscript is not finished yet, this is the stage before editing.
            </p>
            <Link
              href="/book-writing-services/"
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
              {"Formatting & Typesetting"}
            </h3>
            <p style={css("margin: 0 0 10px")}>
              The edited text laid out as a print interior and an eBook file.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              It starts once the edit is complete, so pages are not reworked.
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
              Book Cover Design
            </h3>
            <p style={css("margin: 0 0 10px")}>An original cover for your print and eBook editions.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Cover design can begin while the edit is under way.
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
              Setup and submission of your finished book on the platforms you choose.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The last stage, once the text and the files are final.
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
            How the edit works
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. The scope is agreed first, and every change is yours to accept.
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
                Manuscript Submission
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You send us your manuscript and tell us about the book, its readers and your goals.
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
                Editorial Assessment
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We review it and identify what it needs, from structural work to a final proofread.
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
                Scope and Quote
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We confirm the level of editing with you and send a written quote before any work begins.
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
                The Edit
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We edit the manuscript at the agreed level and explain the reasons behind significant changes.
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
                Your Review
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You go through the changes, keep the ones you agree with and raise any questions.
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
                Final Proofread and Delivery
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                After your revisions we complete the final proofread, where it is part of your scope, and
                deliver the finished manuscript.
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
              Start Your Edit
            </a>
          </div>
        </div>
      </section>
      <section style={css("position: relative; overflow: hidden; background: #1b2433; color: #fbf7ee")}>
        <Img
          name="hero-library"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 40%",
          )}
          priority
        />
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.92)")}></div>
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
            Careful with your words, honest about your draft
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            Handing over a manuscript for criticism is not easy. This is how we treat it.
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
                Your voice is preserved
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                We edit to make your writing clearer, not to make it sound like someone else.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                You decide what changes
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Every suggestion is yours to accept or reject. You have the last word on your own book.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The edit you need, no more
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                We recommend the level your manuscript needs, even when that is less than you expected.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Scope confirmed first
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The level of editing and what it covers are set out in a written quote before work begins.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Honest feedback
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                If a chapter is not working, we say so, explain why and suggest how to fix it.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Ready for what comes next
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                When the text is final, formatting, cover design and publishing are available from the same
                team.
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
              Who editing and proofreading are for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Editing suits any author with a draft, whether it needs rebuilding or only a final check.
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
                  Authors finishing a first draft
                </span>{" "}
                who want to know what it needs.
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
                  Writers revising after reader feedback
                </span>{" "}
                and unsure what to change.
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
                  Fiction writers
                </span>{" "}
                refining plot, pacing and character.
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
                  Business and nonfiction authors
                </span>{" "}
                tightening an argument.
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
                  Educators
                </span>{" "}
                preparing instructional material.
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
                  Self-publishing authors
                </span>{" "}
                who want a final check before release.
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
              Questions authors ask about editing
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>What is the difference between editing and proofreading?</span>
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
                Editing improves the content and the language, and can involve changes to structure or
                sentences. Proofreading is the final review, and catches the typos, formatting slips and
                language errors that remain.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Which level of editing does my book need?</span>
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
                That depends on the draft. We assess your manuscript, recommend the level that fits and
                confirm the scope with you before any work begins.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will my book still sound like me?</span>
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
                Yes. We edit for clarity and consistency, not to replace your voice, and you decide which
                suggestions to keep.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you edit both fiction and nonfiction?</span>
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
                  "Yes. We edit fiction, including romance, mystery and thriller, fantasy, science fiction and historical fiction, and nonfiction, including memoir, biography, business, self-help and educational books. We edit children's books too."
                }
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you guarantee an error-free book?</span>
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
                No. No edit can promise a book free of every error. Each pass removes more, which is why the
                proofread comes last, after all other changes are made.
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
                Both depend on the length of the manuscript, the level of editing and the condition of the
                draft. You receive a written quote before you commit to anything.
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
                  "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(30px, 2.9vw, 42px); line-height: 1.2; text-wrap: balance",
                )}
              >
                Send us the draft. We will tell you what it needs.
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Share your manuscript and where you want to take it. We will recommend the right level of
                editing and send you a written quote.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Get Your Manuscript Reviewed
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
