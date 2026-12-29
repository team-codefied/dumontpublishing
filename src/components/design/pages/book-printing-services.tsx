// Generated from the page design "book-printing-services.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function BookPrintingPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Book Printing Services · Paperback, hardcover and illustrated editions · You approve the proof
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
              Book Printing Services
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Book printing that puts finished copies in your <em style={css("font-style: italic")}>hands</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We check your files, guide you through paper, binding, trim size and colour, and coordinate your
              print run. You approve a proof before production begins.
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
                See Your Print Options
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              {"Paperback · Hardcover · Children's · Full colour · Black and white"}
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
                  defaultValue="Book Printing"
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
            A printed book is a milestone you can hold
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            A file becomes a book when it is printed. The paper, the binding, the trim size and the choice of
            colour all shape how it feels in the hand, and each of them affects what it costs.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            Those choices are hard to make without guidance. We explain each of them in plain language, check
            that your cover and interior files meet the print specifications and coordinate the requirements
            of your print project.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            Nothing goes to press until you have seen it. You review a proof and approve it before production
            begins, and the finished books are reviewed before delivery.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Plan Your Print Run
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <Img
            name="stacked-books"
            alt="A stack of clothbound books against a white brick wall"
            style={css(
              "display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% center",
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
            Print options for every kind of book
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Paper, binding and colour all change the finished book. These are the options open to you.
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
                Paperback Book Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Flexible printed editions for novels, nonfiction and general reading.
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
                The format most readers expect for a novel or a nonfiction title.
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
                Hardcover Book Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Durable editions with a premium presentation.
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
                A lasting edition for gifts, collectors and special releases.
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
                {"Children's Book Printing"}
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Illustrated books printed with the paper and colour they call for.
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
                Paper and colour are chosen with the illustrations in mind.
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
                Full-Colour Book Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                For illustrated books, photography and other visual content.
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
                Images are printed in colour throughout the book.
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
                Black-and-White Book Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                For text-focused books such as novels and most nonfiction.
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
                A simpler specification for books that are mostly text.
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
                Short-Run and Bulk Printing
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Small first runs and larger quantities, depending on production capacity and availability.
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
                You order the number of copies you actually need.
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
            The file check
          </p>
          <h2
            style={css(
              "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(34px, 3.3vw, 46px); line-height: 1.12; text-wrap: balance; text-align: center",
            )}
          >
            What we check before printing
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            Before your books go to press, we check both files against the print specifications, so problems
            are caught on screen and not on paper.
          </p>
          <div className="pc" style={css("margin-top: 48px")}>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <div
                role="img"
                aria-label="The full print cover of “The Power of Starting Again” laid flat: back cover, spine and front cover, with the bleed, crop marks and safe margins marked."
                style={css(
                  "position: relative; height: 300px; overflow: hidden; background: #1b2433; display: flex; align-items: center; justify-content: center",
                )}
              >
                <div
                  aria-hidden="true"
                  className="pc-art"
                  style={css(
                    "position: relative; display: flex; box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45)",
                  )}
                >
                  <div
                    style={css(
                      "position: relative; height: 100%; aspect-ratio: 2 / 3; overflow: hidden; background: #f3e4d6",
                    )}
                  >
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 17%; width: 46%; height: 5px; border-radius: 2px; background: #1e2a44",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 23%; width: 28%; height: 3px; border-radius: 2px; background: #b84a1c",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 32.0%; width: 72%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 38.2%; width: 72%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 44.4%; width: 66%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 50.6%; width: 72%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 56.8%; width: 70%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 14%; top: 63.0%; width: 44%; height: 3px; border-radius: 2px; background: #c8b6a3",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 0; right: 0; bottom: 0; height: 14%; background: #242320",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; right: 12%; bottom: 9%; width: 30%; height: 15%; background: #ffffff; padding: 3px 4px; box-sizing: border-box",
                      )}
                    >
                      <div
                        style={css(
                          "width: 100%; height: 100%; background: repeating-linear-gradient(90deg, #1b1b1b 0 1px, #ffffff 1px 3px, #1b1b1b 3px 5px, #ffffff 5px 6px)",
                        )}
                      ></div>
                    </div>
                    <div
                      style={css("position: absolute; inset: 7%; border: 1px dashed rgba(122, 36, 48, 0.75)")}
                    ></div>
                  </div>
                  <div
                    style={css(
                      "position: relative; height: 100%; width: 20px; flex: none; background: #ead7c6; box-shadow: inset 1px 0 0 rgba(0, 0, 0, 0.14), inset -1px 0 0 rgba(0, 0, 0, 0.14)",
                    )}
                  >
                    <div
                      style={css(
                        "position: absolute; left: 8px; top: 12%; width: 4px; height: 40%; border-radius: 2px; background: #b84a1c",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 8.5px; top: 58%; width: 3px; height: 18%; border-radius: 2px; background: #1e2a44",
                      )}
                    ></div>
                    <div
                      style={css(
                        "position: absolute; left: 0; right: 0; bottom: 0; height: 14%; background: #242320",
                      )}
                    ></div>
                  </div>
                  <div style={css("position: relative; height: 100%; aspect-ratio: 2 / 3")}>
                    <Img
                      name="cover-the-power-of-starting-again"
                      alt=""
                      style={css("display: block; width: 100%; height: 100%; object-fit: cover")}
                    />
                    <div
                      style={css(
                        "position: absolute; inset: 7%; border: 1px dashed rgba(255, 253, 248, 0.9)",
                      )}
                    ></div>
                  </div>
                  <div style={css("position: absolute; inset: -9px; border: 1px dashed #e3c9a0")}></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: -30px; top: 0; width: 14px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: 0; top: -30px; width: 1px; height: 14px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: -30px; top: 0; width: 14px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: 0; top: -30px; width: 1px; height: 14px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: -30px; bottom: 0; width: 14px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: 0; bottom: -30px; width: 1px; height: 14px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: -30px; bottom: 0; width: 14px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: 0; bottom: -30px; width: 1px; height: 14px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; left: 0; right: 0; top: calc(100% + 18px); display: flex; text-align: center; font-size: 10px; line-height: 1; letter-spacing: 1.8px; text-transform: uppercase; color: #e3c9a0; white-space: nowrap",
                    )}
                  >
                    <span style={css("flex: 1 1 0")}>Back</span>
                    <span style={css("flex: none; width: 20px; display: flex; justify-content: center")}>
                      Spine
                    </span>
                    <span style={css("flex: 1 1 0")}>Front</span>
                  </div>
                </div>
              </div>
              <div style={css("padding: 28px 34px 32px")}>
                <h3
                  style={css(
                    "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 32px; line-height: 1.15; color: #1b2433",
                  )}
                >
                  Cover
                </h3>
                <ul
                  style={css(
                    "list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 26px; font-size: 17px; color: #333946",
                  )}
                >
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Front, spine and back cover
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Bleed and safe margins
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Print-ready PDF file
                  </li>
                </ul>
              </div>
            </article>
            <article
              style={css(
                "display: flex; flex-direction: column; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; overflow: hidden",
              )}
            >
              <div
                role="img"
                aria-label="An open book showing two typeset pages of text, with the trim size and the binding edge marked."
                style={css(
                  "position: relative; height: 300px; overflow: hidden; background: #1b2433; display: flex; align-items: center; justify-content: center",
                )}
              >
                <div
                  aria-hidden="true"
                  className="pc-art"
                  style={css(
                    "position: relative; display: flex; box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45)",
                  )}
                >
                  <div
                    style={css(
                      "position: relative; height: 100%; aspect-ratio: 2 / 3; overflow: hidden; background: #fbf7ee; box-shadow: inset -12px 0 14px -10px rgba(0, 0, 0, 0.28)",
                    )}
                  >
                    <div
                      style={css(
                        "position: absolute; left: 0; top: 0; width: 200%; height: 200%; box-sizing: border-box; transform: scale(0.5); transform-origin: 0 0; font-size: 12.5px; line-height: 20px; color: #2a2f3a; padding: 44px 34px 0 40px",
                      )}
                    >
                      <div
                        style={css(
                          "position: absolute; left: 0; right: 0; top: 18px; text-align: center; font-size: 8.5px; line-height: 1; letter-spacing: 2px; text-transform: uppercase; color: #8a7f6a",
                        )}
                      >
                        Chapter 3
                      </div>
                      <p style={css("margin: 0; height: 320px; overflow: hidden; text-align: justify")}>
                        It was my brother who found the letters, the summer the river ran dry. He had gone
                        down to the old landing to look for the boat our father sank there, and he came back
                        at dusk with a biscuit tin under his arm and mud to his knees. He would not say where
                        he had found it. He set it on the kitchen table, between the bread and the lamp, and
                        we all looked at it as if it might speak. My grandmother dried her hands slowly on her
                        apron. She knew the tin, that much was plain, and she did not reach for it. Outside,
                        the cattle were calling for water that was not there, and nobody moved to see to them.
                      </p>
                      <div
                        style={css(
                          "position: absolute; left: 0; right: 0; bottom: 20px; text-align: center; font-size: 11px; line-height: 1",
                        )}
                      >
                        42
                      </div>
                    </div>
                  </div>
                  <div
                    style={css(
                      "position: relative; height: 100%; aspect-ratio: 2 / 3; overflow: hidden; background: #fbf7ee; box-shadow: inset 12px 0 14px -10px rgba(0, 0, 0, 0.28)",
                    )}
                  >
                    <div
                      style={css(
                        "position: absolute; left: 0; top: 0; width: 200%; height: 200%; box-sizing: border-box; transform: scale(0.5); transform-origin: 0 0; font-size: 12.5px; line-height: 20px; color: #2a2f3a; padding: 44px 40px 0 34px",
                      )}
                    >
                      <div
                        style={css(
                          "position: absolute; left: 0; right: 0; top: 18px; text-align: center; font-size: 8.5px; line-height: 1; letter-spacing: 2px; text-transform: uppercase; color: #8a7f6a",
                        )}
                      >
                        Chapter 3
                      </div>
                      <p
                        style={css(
                          "margin: 0; height: 320px; overflow: hidden; text-align: justify; text-indent: 1.4em",
                        )}
                      >
                        The narrow house had stood empty for years. We passed it every morning on the way to
                        school, and every morning my brother ran his stick along its railings to hear them
                        ring. The shutters were closed and the paint had lifted from the door in long grey
                        curls. My grandmother kept the key in a tin on the shelf, and she never spoke about
                        it. We knew better than to ask. But that night, with the letters lying open under the
                        lamp, she took the key down herself and turned it over in her fingers. In the morning,
                        she said, we would go and open the house, all of us together, before the heat came up.
                      </p>
                      <div
                        style={css(
                          "position: absolute; left: 0; right: 0; bottom: 20px; text-align: center; font-size: 11px; line-height: 1",
                        )}
                      >
                        43
                      </div>
                    </div>
                  </div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: 50%; right: 0; top: -15px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: 50%; top: -19px; width: 1px; height: 9px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: 0; top: -19px; width: 1px; height: 9px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: -15px; top: 0; bottom: 0; width: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: -19px; top: 0; width: 9px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; right: -19px; bottom: 0; width: 9px; height: 1px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; left: 50%; right: 0; top: -36px; text-align: center; font-size: 10px; line-height: 1; letter-spacing: 1.8px; text-transform: uppercase; color: #e3c9a0; white-space: nowrap",
                    )}
                  >
                    Trim size
                  </div>
                  <div
                    style={css(
                      "position: absolute; background: #e3c9a0; left: 50%; top: calc(100% + 5px); width: 1px; height: 9px",
                    )}
                  ></div>
                  <div
                    style={css(
                      "position: absolute; left: 0; right: 0; top: calc(100% + 20px); text-align: center; font-size: 10px; line-height: 1; letter-spacing: 1.8px; text-transform: uppercase; color: #e3c9a0; white-space: nowrap",
                    )}
                  >
                    Binding
                  </div>
                </div>
              </div>
              <div style={css("padding: 28px 34px 32px")}>
                <h3
                  style={css(
                    "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 32px; line-height: 1.15; color: #1b2433",
                  )}
                >
                  Interior
                </h3>
                <ul
                  style={css(
                    "list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 26px; font-size: 17px; color: #333946",
                  )}
                >
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Trim size
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Paper
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Page count
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Binding requirements
                  </li>
                  <li style={css("display: flex; align-items: center; gap: 9px")}>
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="#7a2430"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={css("flex: none")}
                    >
                      <path d="M3 8.5 L6.5 12 L13 4.5" />
                    </svg>
                    Colour or black-and-white printing
                  </li>
                </ul>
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
          Before the press and after it
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          Printing starts from finished files. Each of these can be taken separately.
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
            <p style={css("margin: 0 0 10px")}>The print interior, typeset to your trim size.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              This is the interior file the print run is made from.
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
            <p style={css("margin: 0 0 10px")}>The full print cover: front, spine and back.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The spine is set to your page count and paper before printing.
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
            <p style={css("margin: 0 0 10px")}>Your book set up for sale on the platforms you choose.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Printed copies and online availability can be arranged side by side.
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
            <p style={css("margin: 0 0 10px")}>Getting your published book into suitable retail channels.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              For readers who will buy the book from a retailer, not from you directly.
            </p>
            <Link
              href="/book-distribution-services/"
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
            How your book goes to print
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. Nothing is printed until you have approved the proof.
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
                Print Brief
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You tell us about the book, the edition and the number of copies you have in mind.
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
                Specifications
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We agree the paper, binding, trim size and colour with you, and send a written quote.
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
                File Check
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We check your cover and interior files against the print specifications.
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
                Proof Approval
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                You review a proof and approve it before production begins.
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
                Production
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                Your books are printed and bound to the agreed specification.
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
                Quality Review
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>The finished books are reviewed before delivery.</p>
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
              Request a Print Quote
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
            A print run you approve before it starts
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            Printing is the stage where mistakes become expensive. This is how we reduce the risk.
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
                Every choice explained
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Paper, binding, trim size and colour are explained in plain language before you decide.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Files checked first
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Cover and interior files are checked against the print specifications before anything is
                produced.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Proof before production
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                You review and approve a proof before the print run begins.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                The run size is yours
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Short runs and larger quantities are both possible, subject to availability.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Reviewed before delivery
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Finished books get a final quality review before they are sent to you.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Files from the same team
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                If your interior or cover is not print-ready, the same team can prepare it.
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
              Who book printing is for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Book printing suits any author who wants physical copies, from a small first run to a larger
              order.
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
                  Novelists
                </span>{" "}
                printing a first paperback.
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
                  Authors of illustrated and photography books
                </span>{" "}
                who need full-colour printing.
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
                with illustrated pages.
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
                  Speakers
                </span>{" "}
                who sell books at events.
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
                  Authors who want a hardcover
                </span>{" "}
                as a premium edition.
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
                  Authors ordering a small first run
                </span>{" "}
                before committing to more.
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
              Questions authors ask about book printing
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you print both paperback and hardcover?</span>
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
                {"Yes. Both are available, along with children's books and other illustrated editions."}
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can I order a small number of copies?</span>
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
                Yes. Short runs are available as well as larger quantities, subject to availability. The run
                size is your choice, and your quote is based on it.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you print illustrated and full-colour books?</span>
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
                  "Yes. Full-colour printing is available for illustrated books, photography and children's books, and black-and-white printing for books that are mostly text."
                }
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will you check my files before printing?</span>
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
                Yes. We check the cover for spine, bleed and safe margins, and the interior for trim size,
                page count and binding requirements, before anything is produced.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will I see a proof before the print run?</span>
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
                Yes. You review a proof and approve it before production begins.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>How much does printing cost, and how long does it take?</span>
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
                Both depend on the number of copies, the page count, the binding, the paper and the choice of
                colour. You receive a written quote before you commit to anything.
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
          name="books-backdrop"
          alt=""
          style={css(
            "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 45%",
          )}
        />
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.88)")}></div>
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
                {"Let's bring your book into print."}
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Tell us about your book, the edition and the number of copies you need. We will come back with
                a written quote for the print run.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Start Printing
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
