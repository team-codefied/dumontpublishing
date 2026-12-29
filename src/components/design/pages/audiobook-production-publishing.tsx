// Generated from the page design "audiobook-production-publishing.html". Markup, style values and SVG are the
// design's own, so a changed design can be re-applied by regenerating this file.
import Link from "next/link";
import { Img } from "@/components/design/Img";
import { QuoteForm, SubmitButton, FormStatus } from "@/components/design/QuoteForm";
import { css } from "@/lib/css";
import { DesignFooter } from "@/components/design/DesignFooter";
import { DesignHeader } from "@/components/design/DesignHeader";
import { DesignShell } from "@/components/design/DesignShell";

export function AudiobookProductionPage() {
  return (
    <DesignShell footer={<DesignFooter />}>
      <div
        style={css(
          "background: #1b2433; color: #ede6d6; text-align: center; padding: 10px 24px; font-size: 14px; letter-spacing: 1.12px; text-transform: uppercase",
        )}
      >
        Audiobook Production Services · Narration, editing and mastering · Voice chosen with you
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
              Audiobook Production Services
            </p>
            <h1
              style={css(
                "margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(40px, 4.4vw, 62px); line-height: 1.05; text-wrap: balance",
              )}
            >
              Audiobook production that gives your book a <em style={css("font-style: italic")}>voice</em>
            </h1>
            <p
              style={css(
                "margin: 28px 0 0; max-width: 580px; font-size: 21px; line-height: 1.55; color: #e9e1d0",
              )}
            >
              We adapt your manuscript for listening, agree the narration style and voice with you, and handle
              recording, editing and mastering. The finished audio is prepared for platforms such as Audible
              and Spotify.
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
                See the Production Stages
              </a>
            </div>
            <p
              style={css(
                "margin: 40px 0 0; padding-top: 24px; border-top: 1px solid #3a4254; font-size: 13px; letter-spacing: 2.3px; text-transform: uppercase; color: #e3c9a0",
              )}
            >
              Narration · Script · Recording · Mastering · Audible · Spotify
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
                  defaultValue="Audiobooks"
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
            Some readers will only ever listen
          </h2>
          <p style={css("margin: 22px 0 0; max-width: 620px; color: #3d4350")}>
            Audiobooks travel with people on commutes, walks and long drives. For listeners who rarely sit
            down with a printed book, an audio edition may be the only way your book reaches them.
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            {
              "A good audiobook is more than a manuscript read aloud. The text has to be adapted for the ear, the voice has to suit the book and the audio has to meet each platform's technical standards."
            }
          </p>
          <p style={css("margin: 14px 0 0; max-width: 620px; color: #3d4350")}>
            We handle that production with you. You help choose the narration approach and the voice, and the
            finished files are prepared for audiobook platforms with their specifications checked.
          </p>
          <div style={css("display: flex; margin-top: 32px")}>
            <a
              href="#quote"
              style={css(
                "display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 14px 28px; border: 1px solid #1b2433; color: #1b2433; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Discuss Your Audiobook
            </a>
          </div>
        </div>
        <div
          style={css(
            "flex: 1 1 360px; max-width: 440px; min-width: 0; padding: 10px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-sizing: border-box",
          )}
        >
          <div
            role="img"
            aria-label="Illustration of a recording desk: a studio microphone with a pop filter, a tablet showing the script on a stand, a lamp and a plant, with an audio player playing chapter 1."
            style={css("position: relative; overflow: hidden; background: #1b2433")}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 420 525"
              style={css("display: block; width: 100%; height: auto")}
            >
              <defs>
                <radialGradient id="ab-glow">
                  <stop offset="0" stopColor="#f3e2bd" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#f3e2bd" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="420" height="525" fill="#1b2433" />
              <rect x="112" y="0" width="9" height="372" fill="#222d42" />
              <rect x="127" y="0" width="9" height="372" fill="#222d42" />
              <rect x="142" y="0" width="9" height="372" fill="#222d42" />
              <rect x="157" y="0" width="9" height="372" fill="#222d42" />
              <rect x="172" y="0" width="9" height="372" fill="#222d42" />
              <rect x="187" y="0" width="9" height="372" fill="#222d42" />
              <rect x="202" y="0" width="9" height="372" fill="#222d42" />
              <rect x="217" y="0" width="9" height="372" fill="#222d42" />
              <rect x="232" y="0" width="9" height="372" fill="#222d42" />
              <rect x="247" y="0" width="9" height="372" fill="#222d42" />
              <rect x="262" y="0" width="9" height="372" fill="#222d42" />
              <rect x="277" y="0" width="9" height="372" fill="#222d42" />
              <rect x="292" y="0" width="9" height="372" fill="#222d42" />
              <circle cx="33" cy="270" r="175" fill="url(#ab-glow)" />
              <path d="M430 0 Q380 6 318 40 Q384 30 430 20 Z" fill="#4d6a57" />
              <path d="M430 20 Q360 40 296 110 Q372 78 430 44 Z" fill="#3d5646" />
              <path d="M430 60 Q372 96 330 172 Q392 128 430 86 Z" fill="#4d6a57" />
              <path d="M430 104 Q392 150 378 214 Q414 164 430 128 Z" fill="#3d5646" />
              <rect x="0" y="394" width="420" height="131" fill="#131a26" />
              <rect x="0" y="372" width="420" height="22" fill="#c49a58" />
              <rect x="0" y="372" width="420" height="3" fill="#dbb673" />
              <rect x="27" y="322" width="12" height="50" fill="#8a6a2f" />
              <ellipse cx="33" cy="371" rx="20" ry="4" fill="#8a6a2f" />
              <path d="M-6 322 L72 322 L56 262 L10 262 Z" fill="#f3e2bd" />
              <line x1="22.4" y1="262" x2="15.2" y2="322" stroke="#e3c9a0" strokeWidth="1" />
              <line x1="30.8" y1="262" x2="28.4" y2="322" stroke="#e3c9a0" strokeWidth="1" />
              <line x1="39.2" y1="262" x2="41.6" y2="322" stroke="#e3c9a0" strokeWidth="1" />
              <line x1="47.6" y1="262" x2="54.8" y2="322" stroke="#e3c9a0" strokeWidth="1" />
              <path d="M248 370 L404 370 L392 176 L260 176 Z" fill="#0e141d" />
              <path d="M248 370 L260 176 L392 176" fill="none" stroke="#2a3446" strokeWidth="1" />
              <rect
                x="280"
                y="204"
                width="92"
                height="138"
                rx="9"
                fill="#06090e"
                stroke="#2a3446"
                strokeWidth="1"
              />
              <rect x="287" y="213" width="78" height="120" rx="2" fill="#f4f0e6" />
              <rect x="312" y="224" width="28" height="3" rx="1.5" fill="#1b2433" />
              <rect x="295" y="236" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="244" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="252" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="260" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="268" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="276" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="284" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="292" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="300" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="308" width="62" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="295" y="316" width="38" height="2.4" rx="1.2" fill="#c9c0ac" />
              <rect x="268" y="342" width="116" height="9" rx="2" fill="#1a2331" />
              <path d="M140 371 C112 380 98 430 86 525" fill="none" stroke="#0b1017" strokeWidth="3" />
              <path
                d="M176 322 C122 322 96 292 104 236"
                fill="none"
                stroke="#0b1017"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="104" cy="190" r="44" fill="#0b1017" opacity="0.8" />
              <circle cx="104" cy="190" r="44" fill="none" stroke="#0b1017" strokeWidth="5" />
              <circle cx="104" cy="190" r="37" fill="none" stroke="#2a3446" strokeWidth="1" />
              <ellipse cx="176" cy="369" rx="46" ry="7" fill="#0b1017" />
              <rect x="172.5" y="290" width="7" height="78" fill="#0b1017" />
              <rect x="150" y="132" width="52" height="150" rx="24" fill="#d6cfbf" />
              <path d="M150 196 V156 A26 24 0 0 1 202 156 V196 Z" fill="#b9b2a1" />
              <line x1="158" y1="144" x2="194" y2="144" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="151" x2="199" y2="151" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="158" x2="199" y2="158" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="165" x2="199" y2="165" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="172" x2="199" y2="172" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="179" x2="199" y2="179" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="186" x2="199" y2="186" stroke="#9b9483" strokeWidth="0.9" />
              <line x1="153" y1="193" x2="199" y2="193" stroke="#9b9483" strokeWidth="0.9" />
              <rect x="150" y="196" width="52" height="6" fill="#8f8876" />
              <rect x="158" y="212" width="5" height="54" rx="2.5" fill="#ece6d8" opacity="0.85" />
              <circle cx="178" cy="224" r="2.6" fill="#8f8876" />
              <path
                d="M138 214 V250 Q138 292 176 292 Q214 292 214 250 V214"
                fill="none"
                stroke="#0b1017"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="138" cy="234" r="5.5" fill="#0b1017" />
              <circle cx="214" cy="234" r="5.5" fill="#0b1017" />
            </svg>
            <div
              aria-hidden="true"
              style={css(
                "position: absolute; left: 16px; right: 16px; bottom: 16px; display: flex; align-items: center; gap: 14px; padding: 12px 16px; background: #fffdf8; border: 1px solid #d8cfbc; border-radius: 2px; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4)",
              )}
            >
              <span
                style={css(
                  "flex: none; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #7a2430",
                )}
              >
                <svg width="14" height="16" viewBox="0 0 14 16">
                  <path d="M2.5 1.5 L13 8 L2.5 14.5 Z" fill="#fbf7ee" />
                </svg>
              </span>
              <span style={css("flex: none")}>
                <span
                  style={css(
                    "display: block; font-size: 10.5px; line-height: 1.3; letter-spacing: 1.8px; text-transform: uppercase; color: #7a2430",
                  )}
                >
                  Now playing
                </span>
                <span
                  style={css(
                    "display: block; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 20px; line-height: 1.15; color: #1b2433",
                  )}
                >
                  Chapter 1
                </span>
              </span>
              <svg
                viewBox="0 0 148 30"
                preserveAspectRatio="none"
                style={css("flex: 1 1 0; min-width: 0; height: 30px")}
              >
                <rect x="0" y="11" width="3" height="8" rx="1.5" fill="#7a2430" />
                <rect x="5" y="8" width="3" height="14" rx="1.5" fill="#7a2430" />
                <rect x="10" y="4" width="3" height="22" rx="1.5" fill="#7a2430" />
                <rect x="15" y="9" width="3" height="12" rx="1.5" fill="#7a2430" />
                <rect x="20" y="2" width="3" height="26" rx="1.5" fill="#7a2430" />
                <rect x="25" y="6" width="3" height="18" rx="1.5" fill="#7a2430" />
                <rect x="30" y="10" width="3" height="10" rx="1.5" fill="#7a2430" />
                <rect x="35" y="3" width="3" height="24" rx="1.5" fill="#7a2430" />
                <rect x="40" y="7" width="3" height="16" rx="1.5" fill="#7a2430" />
                <rect x="45" y="1" width="3" height="28" rx="1.5" fill="#7a2430" />
                <rect x="50" y="5" width="3" height="20" rx="1.5" fill="#7a2430" />
                <rect x="55" y="9" width="3" height="12" rx="1.5" fill="#7a2430" />
                <rect x="60" y="4" width="3" height="22" rx="1.5" fill="#d8cfbc" />
                <rect x="65" y="10.5" width="3" height="9" rx="1.5" fill="#d8cfbc" />
                <rect x="70" y="6.5" width="3" height="17" rx="1.5" fill="#d8cfbc" />
                <rect x="75" y="2.5" width="3" height="25" rx="1.5" fill="#d8cfbc" />
                <rect x="80" y="8.5" width="3" height="13" rx="1.5" fill="#d8cfbc" />
                <rect x="85" y="4.5" width="3" height="21" rx="1.5" fill="#d8cfbc" />
                <rect x="90" y="1.5" width="3" height="27" rx="1.5" fill="#d8cfbc" />
                <rect x="95" y="9.5" width="3" height="11" rx="1.5" fill="#d8cfbc" />
                <rect x="100" y="5.5" width="3" height="19" rx="1.5" fill="#d8cfbc" />
                <rect x="105" y="7.5" width="3" height="15" rx="1.5" fill="#d8cfbc" />
                <rect x="110" y="3" width="3" height="24" rx="1.5" fill="#d8cfbc" />
                <rect x="115" y="11" width="3" height="8" rx="1.5" fill="#d8cfbc" />
                <rect x="120" y="6" width="3" height="18" rx="1.5" fill="#d8cfbc" />
                <rect x="125" y="2" width="3" height="26" rx="1.5" fill="#d8cfbc" />
                <rect x="130" y="9" width="3" height="12" rx="1.5" fill="#d8cfbc" />
                <rect x="135" y="5" width="3" height="20" rx="1.5" fill="#d8cfbc" />
                <rect x="140" y="8" width="3" height="14" rx="1.5" fill="#d8cfbc" />
                <rect x="145" y="10.5" width="3" height="9" rx="1.5" fill="#d8cfbc" />
              </svg>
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
            Every stage of audiobook production
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            From the choice of voice to the finished files, these are the stages we handle for you.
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
                Audiobook Narration
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                We help you choose a narration approach and a voice style that suit your book and its
                listeners.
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
                The voice fits the book instead of working against it.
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
                AI Audiobook Production
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                {
                  "AI-assisted narration for projects and platforms where it is appropriate, subject to each platform's publishing requirements."
                }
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
                Another route to an audio edition, used only where the rules allow it.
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
                Script Preparation
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Your text adapted for clear, natural spoken delivery, with a pronunciation review of names and
                terms.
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
                Listeners hear the book the way you meant it to sound.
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
                Audio Recording
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Narration recorded to appropriate production standards.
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
                A clean recording to build the finished audiobook from.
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
                Audio Editing and Mastering
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Editing for clarity, pacing and consistency, then mastering to platform technical standards.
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
                The audio sounds even from the first chapter to the last.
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
                Distribution Preparation
              </h3>
              <p style={css("margin: 0; flex-grow: 1; color: #3d4350")}>
                Your finished audio prepared for suitable audiobook platforms, with chapters organised to
                their requirements.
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
                Your files are ready for the platforms you choose.
              </p>
            </div>
          </div>
          <p
            style={css(
              "margin: 56px 0 22px; text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: 30px; line-height: 1; color: #a0762a",
            )}
          >
            Recorded or AI-assisted narration?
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
                Recorded narration
              </span>
              <p style={css("margin: 0; color: #333946")}>
                A voice chosen with your input records the book. It suits books where performance and
                character matter.
              </p>
            </div>
            <div style={css("padding: 26px 32px; border-right: 1px solid #d8cfbc; margin-right: -1px")}>
              <span
                style={css(
                  "display: block; margin-bottom: 4px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #7a2430",
                )}
              >
                AI-assisted narration
              </span>
              <p style={css("margin: 0; color: #333946")}>
                A generated voice reads the prepared script. It is an option for appropriate projects, and
                only on platforms whose rules permit it.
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
          What goes alongside the audio edition
        </h2>
        <p
          style={css(
            "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
          )}
        >
          An audiobook is another edition of your book. Each of these can be taken separately.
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
            <p style={css("margin: 0 0 10px")}>Your eBook, paperback or hardcover set up and submitted.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              The audio edition can be released alongside the text editions or later.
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
              Book Cover Design
            </h3>
            <p style={css("margin: 0 0 10px")}>A cover designed for your genre, adapted for each edition.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              Audiobook platforms ask for a square version of the cover.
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
              Book Marketing
            </h3>
            <p style={css("margin: 0 0 10px")}>A launch plan, content and reader outreach.</p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              A new audio edition is a fresh reason to talk about your book.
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
              Distribution
            </h3>
            <p style={css("margin: 0 0 10px")}>
              Making your book available through suitable retail channels.
            </p>
            <p style={css("margin: 0; flex-grow: 1; font-size: 17px; color: #3d4350")}>
              For the print and eBook editions of the same book.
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
            How your audiobook is made
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #3d4350",
            )}
          >
            6 steps. The narration approach and the voice are agreed with you first.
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
                Manuscript Assessment
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We review your book and tell you how well it suits audio and what would need adapting.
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
                Narration and Voice
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We agree the narration approach, the style and the voice with you.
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
                Script Preparation
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We adapt the text for listening and review the pronunciation of names and terms with you.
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
                Recording
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                The narration is recorded, or generated where AI-assisted narration has been agreed.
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
                Editing and Mastering
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We edit for clarity, pacing and consistency, and master the audio to platform standards.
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
                Quality Check and Delivery
              </h3>
              <p style={css("margin: 0; color: #3d4350")}>
                We check the finished audio and prepare the files for publishing and distribution.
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
              Plan Your Audiobook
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
            The voice is your choice. The production is ours.
          </h2>
          <p
            style={css(
              "margin: 16px auto 0; max-width: 680px; text-align: center; text-wrap: balance; font-size: 19px; color: #d9d1c0",
            )}
          >
            Listeners judge an audiobook within minutes. This is how we approach the production.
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
                Voice chosen with you
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The narration style and voice are selected with your input, not assigned.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Open about AI narration
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                If AI-assisted narration is used, you know it, and it is used only where platform rules allow.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Written for the ear
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The script is adapted for natural spoken delivery before anything is recorded.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Mastered to standard
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                Audio is edited and mastered to the technical standards of audiobook platforms.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Checked before delivery
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                The finished audio goes through quality assurance before it is prepared for release.
              </p>
            </div>
            <div style={css("border-top: 1px solid #56607a; padding-top: 24px")}>
              <h3
                style={css(
                  "margin: 0 0 10px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.2; color: #fbf7ee",
                )}
              >
                Scope agreed in writing
              </h3>
              <p style={css("margin: 0; color: #d9d1c0")}>
                What the production includes is set out in a written quote before work starts.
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
              Who audiobook production is for
            </h2>
            <p
              style={css(
                "margin: 20px 0 0; max-width: 420px; text-wrap: pretty; font-size: 19px; color: #3d4350",
              )}
            >
              Audio suits any book carried by its words, whether it is already published or still on its way.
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
                  Authors with a published book
                </span>{" "}
                who want to add an audio edition.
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
                  Memoir writers
                </span>{" "}
                who want their story heard.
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
                with readers who listen on the move.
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
                with a strong narrative voice.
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
                making learning material more accessible.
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
                  Authors considering a bilingual edition
                </span>{" "}
                to reach listeners in another language.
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
              Questions authors ask about audiobooks
            </h2>
          </div>
          <div style={css("flex: 999 1 560px; min-width: 0; border-top: 1px solid #d8cfbc")}>
            <details open style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Can you turn my existing book into an audiobook?</span>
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
                Yes. A published book or a finished manuscript can be adapted, provided you hold the audio
                rights. We assess how well it suits audio before production begins.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>{"Can I choose the narrator's voice?"}</span>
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
                Yes. The narration style and the voice are selected with your input before anything is
                recorded.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Do you offer AI-generated narration?</span>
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
                Yes, for projects and platforms where it is appropriate. Each platform sets its own rules on
                AI narration, so we check them first and tell you plainly which approach your audiobook uses.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Will my book need changes for audio?</span>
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
                Sometimes. Text that depends on images, tables or layout has to be adapted so it makes sense
                when heard. We point these out in the assessment and prepare the script with you.
              </p>
            </details>
            <details style={css("border-bottom: 1px solid #d8cfbc")}>
              <summary
                style={css(
                  "display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 0; cursor: pointer; list-style: none; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.25",
                )}
              >
                <span>Which audiobook platforms can I use?</span>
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
                  "We prepare audio editions for platforms such as Audible and Spotify, to each platform's audio specifications. Which platforms suit your book depends on the narration approach and the platform's own requirements."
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
                Both depend on the length of the book and the narration approach. You receive a written quote
                before you commit to anything.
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
        <div style={css("position: absolute; inset: 0; background: rgba(27, 36, 51, 0.93)")}></div>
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
                Ready to hear your book?
              </p>
              <p style={css("margin: 14px 0 0; max-width: 640px; font-size: 19px; color: #d9d1c0")}>
                Tell us about your book and how you imagine it sounding. We will assess it for audio and send
                you a written quote.
              </p>
            </div>
            <a
              href="#quote"
              className="btn"
              style={css(
                "flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 16px 30px; background: #7a2430; color: #fbf7ee; text-decoration: none; border-radius: 2px; font-size: 18px; line-height: 1.3",
              )}
            >
              Start Your Audiobook
            </a>
          </div>
        </div>
      </section>
    </DesignShell>
  );
}
