"use client";

import { useState, type FormEvent } from "react";

import ContactChevron from "../assets/icons/contact-chevron.svg";

const industries = [
  "SMEs",
  "Professional service firms",
  "Startups",
  "Corporate organizations",
  "Non-Profit",
  "Technology Companies",
  "Real estate & construction",
];

type ContactFormProps = {
  variant?: "dark" | "light";
  includeName?: boolean;
  includeNote?: boolean;
};

type FormStatus = "idle" | "sending" | "sent" | "whatsapp" | "failed";

const studioEmail = "cd.jeko.co@gmail.com";
/** 07069917630 in the international format WhatsApp links need. */
const studioWhatsApp = "2347069917630";

/**
 * Web3Forms key for the studio inbox. It is public by design: it can only send
 * mail to the address it was created for.
 */
const web3FormsKey = "";

/** Emails the inquiry to the studio. Resolves only when Web3Forms accepted it. */
async function emailInquiry(form: HTMLFormElement) {
  if (!web3FormsKey) throw new Error("No Web3Forms key yet");
  const data = new FormData(form);
  const read = (field: string) => String(data.get(field) ?? "").trim();
  // Hidden field that only bots fill in. Answer as if it worked.
  if (read("website")) return;
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: web3FormsKey,
      subject: `New website inquiry: ${read("company") || read("name") || read("email")}`,
      from_name: "JEKO website",
      name: read("name") || "-",
      business: read("company") || "-",
      email: read("email"),
      industry: read("industry") || "-",
      message: read("note") || "No extra note.",
    }),
    signal: AbortSignal.timeout(12_000),
  });
  const result: { success?: boolean; message?: string } = await response.json();
  if (!response.ok || result.success !== true)
    throw new Error(result.message || `Status ${response.status}`);
}

/** Ready-to-send WhatsApp and email links that carry the visitor's answers. */
function inquiryLinks(form: HTMLFormElement) {
  const data = new FormData(form);
  const read = (field: string) => String(data.get(field) ?? "").trim();
  const details = [
    ["Name", read("name")],
    ["Business", read("company")],
    ["Email", read("email")],
    ["Industry", read("industry")],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const text = [
    "Hello JEKO, I'd like to start a project.",
    details.join("\n"),
    read("note"),
  ]
    .filter(Boolean)
    .join("\n\n");
  const subject = `New website inquiry: ${read("company") || read("name") || read("email")}`;
  return {
    whatsapp: `https://wa.me/${studioWhatsApp}?text=${encodeURIComponent(text)}`,
    email: `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`,
  };
}

export default function ContactForm({
  variant = "dark",
  includeName = true,
  includeNote = true,
}: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [links, setLinks] = useState({ whatsapp: "", email: "" });

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const ready = inquiryLinks(form);
    setLinks(ready);

    if (submitter?.getAttribute("value") === "whatsapp") {
      // Opened straight from the tap so browsers don't block it.
      window.open(ready.whatsapp, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      await emailInquiry(form);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.warn("Contact form:", error);
      setStatus("failed");
    }
  }

  const isLight = variant === "light";
  const fieldClassName = `h-[84px] w-full border-b ${isLight ? "border-ink/60 text-ink placeholder:text-ink/65" : "border-paper/60 text-paper placeholder:text-paper/65"} bg-transparent px-4 font-body text-base tracking-[-0.04em] focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/70`;
  const buttonClassName =
    "jk-btn min-h-12 rounded-sm px-6 font-action text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint disabled:opacity-60";
  const statusLinkClassName = "text-mint underline underline-offset-4";
  const selectOptionClassName = isLight
    ? "bg-paper text-ink"
    : "bg-ink text-paper";

  const nameField = (
    <div key="name">
      <label htmlFor="contact-name" className="sr-only">
        Your name
      </label>
      <input
        id="contact-name"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Your name:"
        required
        className={fieldClassName}
      />
    </div>
  );
  const emailField = (
    <div key="email">
      <label htmlFor="contact-email" className="sr-only">
        Email address
      </label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder={isLight ? "Email:" : "Email address:"}
        required
        className={fieldClassName}
      />
    </div>
  );
  const companyField = (
    <div key="company">
      <label htmlFor="contact-company" className="sr-only">
        Business name
      </label>
      <input
        id="contact-company"
        name="company"
        type="text"
        autoComplete="organization"
        placeholder={
          isLight ? "Business name:" : "Company or Organization name:"
        }
        className={fieldClassName}
      />
    </div>
  );
  const industryField = (
    <div key="industry" className="relative">
      <label htmlFor="contact-industry" className="sr-only">
        Industry
      </label>
      <select
        id="contact-industry"
        name="industry"
        defaultValue=""
        className={`${fieldClassName} appearance-none pr-12`}
      >
        <option value="" disabled className={selectOptionClassName}>
          Industry:
        </option>
        {industries.map((industry) => (
          <option
            key={industry}
            value={industry}
            className={selectOptionClassName}
          >
            {industry}
          </option>
        ))}
      </select>
      <ContactChevron
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 top-1/2 h-2 w-[14px] -translate-y-1/2 ${isLight ? "text-ink" : "text-paper"}`}
      />
    </div>
  );
  const noteField = (
    <div key="note">
      <label htmlFor="contact-note" className="sr-only">
        Any extra note
      </label>
      <textarea
        id="contact-note"
        name="note"
        placeholder="Any extra note..."
        rows={3}
        maxLength={2000}
        className={`mt-1 min-h-[104px] w-full resize-y border-b bg-transparent px-4 py-6 font-body text-base italic tracking-[-0.04em] focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/70 ${isLight ? "border-ink/60 text-ink placeholder:text-ink/65" : "border-paper/60 text-paper placeholder:text-paper/65"}`}
      />
    </div>
  );

  const fields = isLight
    ? [emailField, companyField, industryField]
    : [
        ...(includeName ? [nameField] : []),
        companyField,
        emailField,
        industryField,
        ...(includeNote ? [noteField] : []),
      ];

  return (
    <form
      aria-label="Contact JEKO Design Studio"
      onSubmit={sendInquiry}
      className="mx-auto flex w-full max-w-[672px] flex-col gap-1"
    >
      {fields}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">Leave this empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <p role="status" className="mt-5 px-4 font-body text-base leading-[1.4]">
        {status === "sent" &&
          "Thank you. Your message has been sent, and we’ll reply by email."}
        {status === "whatsapp" && (
          <>
            Your message is ready in WhatsApp. Press send there to deliver it.
            If nothing opened,{" "}
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={statusLinkClassName}
            >
              open it here
            </a>
            .
          </>
        )}
        {status === "failed" && (
          <>
            Your message didn’t send. Please try again, or{" "}
            <a href={links.email} className={statusLinkClassName}>
              send it from your email app
            </a>
            .
          </>
        )}
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-3 max-sm:flex-col">
        <button
          type="submit"
          value="email"
          disabled={status === "sending"}
          className={`${buttonClassName} bg-mint text-paper`}
        >
          {status === "sending" ? "Sending..." : "Submit"}
        </button>
        <button
          type="submit"
          value="whatsapp"
          className={`${buttonClassName} ${isLight ? "border border-ink/40 hover:border-amber" : "border border-paper/40 hover:border-amber"}`}
        >
          Send on WhatsApp
        </button>
      </div>
    </form>
  );
}
