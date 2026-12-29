"use client";

import {
  createContext,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type FormEvent,
  type FormHTMLAttributes,
} from "react";
import { enquiryStatusMessage, type EnquiryStatus } from "@/lib/useEnquiry";

type FormState = { status: EnquiryStatus; message: string };

const StatusContext = createContext<FormState>({ status: "idle", message: "" });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SENT = "Thank you. Your request has been sent, and we will reply to you by email.";

/**
 * The design's quote form. The markup is passed in unchanged from the page
 * design; this wrapper adds validation, submission to /api/quote/ and honest
 * feedback (including when no inbox is connected yet).
 */
export function QuoteForm({ children, ...attributes }: FormHTMLAttributes<HTMLFormElement>) {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const problems: Array<[string, string]> = [];
    if (value("name").length < 2) problems.push(["name", "Please enter your name."]);
    if (!EMAIL.test(value("email"))) problems.push(["email", "Please enter a valid email address."]);
    if (data.get("consent") !== "on") problems.push(["consent", "Please tick the box so we can reply to you."]);
    if (problems.length) {
      setState({ status: "error", message: problems[0][1] });
      form.querySelector<HTMLElement>(`[name="${problems[0][0]}"]`)?.focus();
      return;
    }

    setState({ status: "sending", message: "Sending…" });
    try {
      const response = await fetch("/api/quote/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          stage: value("stage"),
          service: value("service"),
          services: data.getAll("services").map(String),
          words: value("words"),
          about: value("about"),
          company: value("company"),
          consent: true,
          page: window.location.pathname,
        }),
      });
      if (response.ok) {
        setState({ status: "sent", message: SENT });
        form.reset();
      } else if (response.status === 503) {
        setState({ status: "not_configured", message: enquiryStatusMessage.not_configured ?? "" });
      } else if (response.status === 422) {
        setState({ status: "error", message: "Please check your details and try again." });
      } else {
        setState({ status: "error", message: enquiryStatusMessage.error ?? "" });
      }
    } catch {
      setState({ status: "error", message: enquiryStatusMessage.error ?? "" });
    }
  }

  return (
    <StatusContext.Provider value={state}>
      <form {...attributes} noValidate onSubmit={onSubmit}>
        {children}
        {/* honeypot: hidden from people, tempting to bots */}
        <div aria-hidden style={{ position: "absolute", left: "-9999px", width: 0, height: 0, overflow: "hidden" }}>
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </form>
    </StatusContext.Provider>
  );
}

/** Where the form reports its outcome; sits beneath the submit button. */
export function FormStatus() {
  const { status, message } = useContext(StatusContext);
  if (status === "idle" || !message) return null;
  return (
    <p
      role={status === "sent" || status === "sending" ? "status" : "alert"}
      style={{
        margin: 0,
        fontSize: 15,
        lineHeight: 1.45,
        color: status === "sent" ? "#2f5d3a" : "#7a2430",
      }}
    >
      {message}
    </p>
  );
}

/** The form's submit button; disabled while a request is in flight. */
export function SubmitButton({ children, ...attributes }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const sending = useContext(StatusContext).status === "sending";
  return (
    <button {...attributes} type="submit" disabled={sending} aria-disabled={sending}>
      {children}
    </button>
  );
}
