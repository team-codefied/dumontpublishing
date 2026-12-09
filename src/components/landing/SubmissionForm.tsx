"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check } from "lucide-react";
import { landing } from "@/content/landing";
import { enquiryStatusMessage, type EnquiryStatus } from "@/lib/useEnquiry";
import { fieldControl, fieldLabel, btnPrimary } from "./styles";

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const ACCEPT = ".pdf,.doc,.docx";

type Errors = Partial<Record<"name" | "email" | "file" | "consent", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const readAsBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

/**
 * The manuscript submission form. Validates in the browser, posts to
 * /api/submission/ and reports the outcome truthfully — including when the
 * inbox is not yet connected.
 */
export function SubmissionForm() {
  const { consult } = landing;
  const [status, setStatus] = useState<EnquiryStatus>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [file, setFile] = useState<File | null>(null);

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0] ?? null;
    setFile(chosen);
    setErrors((current) => ({
      ...current,
      file: chosen && chosen.size > MAX_FILE_BYTES ? "Please attach a file under 3 MB." : undefined,
    }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const found: Errors = {};
    if (value("name").length < 2) found.name = "Please enter your name.";
    if (!EMAIL.test(value("email"))) found.email = "Please enter a valid email address.";
    if (file && file.size > MAX_FILE_BYTES) found.file = "Please attach a file under 3 MB.";
    if (data.get("consent") !== "on") found.consent = "Please agree so we can reply to you.";
    setErrors(found);

    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/submission/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          genre: value("genre"),
          stage: value("stage"),
          synopsis: value("synopsis"),
          company: value("company"),
          consent: true,
          file: file
            ? { name: file.name, type: file.type, data: await readAsBase64(file) }
            : undefined,
        }),
      });
      if (response.ok) {
        setStatus("sent");
        form.reset();
        setFile(null);
      } else if (response.status === 503) {
        setStatus("not_configured");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-wine/40 py-12">
        <span className="grid size-14 place-items-center rounded-full bg-wine text-[#fbf7ee]">
          <Check aria-hidden strokeWidth={1.5} />
        </span>
        <p className="mt-6 font-display text-[2rem] leading-tight">Thank you. Your manuscript has been sent for review.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-wine underline underline-offset-4 hover:text-wine-deep"
        >
          Send another submission
        </button>
      </div>
    );
  }

  const invalid = (name: keyof Errors) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});
  const error = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="text-[0.9375rem] text-wine">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sub-name" className={fieldLabel}>
            Name
          </label>
          <input id="sub-name" name="name" type="text" autoComplete="name" required className={fieldControl} {...invalid("name")} />
          {error("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sub-email" className={fieldLabel}>
            Email
          </label>
          <input id="sub-email" name="email" type="email" autoComplete="email" required className={fieldControl} {...invalid("email")} />
          {error("email")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sub-genre" className={fieldLabel}>
            Genre
          </label>
          <select id="sub-genre" name="genre" defaultValue={consult.genres[0]} className={fieldControl}>
            {consult.genres.map((genre) => (
              <option key={genre}>{genre}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="sub-stage" className={fieldLabel}>
            Manuscript stage
          </label>
          <select id="sub-stage" name="stage" defaultValue={consult.stages[0]} className={fieldControl}>
            {consult.stages.map((stage) => (
              <option key={stage}>{stage}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="sub-file" className={fieldLabel}>
          First three chapters (PDF or Word)
        </label>
        <input
          id="sub-file"
          name="file"
          type="file"
          accept={ACCEPT}
          onChange={onFile}
          className={`${fieldControl} file:mr-4 file:cursor-pointer file:rounded-[2px] file:border-0 file:bg-ink file:px-4 file:py-1.5 file:text-[0.9375rem] file:text-[#fbf7ee]`}
          {...invalid("file")}
        />
        {error("file")}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="sub-synopsis" className={fieldLabel}>
          Your synopsis (optional)
        </label>
        <textarea id="sub-synopsis" name="synopsis" rows={4} className={fieldControl} />
      </div>

      {/* honeypot — hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-3 text-[0.9375rem] text-prose">
          <input
            id="sub-consent"
            name="consent"
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-[#7a2430]"
            {...invalid("consent")}
          />
          <label htmlFor="sub-consent">{consult.consent}</label>
        </div>
        {error("consent")}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={`${btnPrimary} w-full !py-[1.05rem] !text-[1.1875rem] disabled:opacity-60`}
      >
        {status === "sending" ? "Sending…" : consult.submit}
      </button>

      {enquiryStatusMessage[status] ? (
        <p role="alert" className="text-[0.9375rem] leading-relaxed text-wine">
          {enquiryStatusMessage[status]}
        </p>
      ) : null}

      <p className="text-center text-base text-muted">
        {consult.questions.text}{" "}
        <Link href={consult.questions.link.href} className="text-wine underline underline-offset-4 hover:text-wine-deep">
          {consult.questions.link.label}
        </Link>
      </p>
    </form>
  );
}
