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

type Channel = "whatsapp" | "email";
type FormStatus =
  "idle" | "sending" | "sent" | "whatsapp" | "invalid" | "failed";

const studioEmail = "cd.jeko.co@gmail.com";
/** 07069917630 in the international format WhatsApp links need. */
const studioWhatsApp = "2347069917630";

const channels: { value: Channel; label: string }[] = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
];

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
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [links, setLinks] = useState({ whatsapp: "", email: "" });

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const ready = inquiryLinks(form);
    setLinks(ready);

    if (channel === "whatsapp") {
      // Opened straight from the tap so browsers don't block it.
      window.open(ready.whatsapp, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (response.status === 400) {
        setStatus("invalid");
        return;
      }
      if (!response.ok) throw new Error(`Status ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      // Direct sending is down: hand the finished message to their email app.
      setStatus("failed");
      window.location.href = ready.email;
    }
  }

  const isLight = variant === "light";
  const fieldClassName = `h-[84px] w-full border-b ${isLight ? "border-ink/60 text-ink placeholder:text-ink/65" : "border-paper/60 text-paper placeholder:text-paper/65"} bg-transparent px-4 font-body text-base tracking-[-0.04em] focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/70`;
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
        required={channel === "email"}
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
      <fieldset className="mt-7 px-4">
        <legend className="font-body text-base tracking-[-0.04em]">
          How would you like to send it?
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {channels.map(({ value, label }) => (
            <label key={value} className="relative cursor-pointer">
              <input
                type="radio"
                name="channel"
                value={value}
                checked={channel === value}
                onChange={() => {
                  setChannel(value);
                  setStatus("idle");
                }}
                disabled={status === "sending"}
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
              />
              <span
                className={`flex min-h-12 min-w-[124px] items-center justify-center rounded-sm border px-5 font-action text-base tracking-[-0.04em] transition-colors duration-200 peer-checked:border-mint peer-checked:bg-mint peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-mint peer-[:not(:checked):hover]:border-amber peer-[:not(:checked):hover]:bg-amber peer-[:not(:checked):hover]:text-ink ${isLight ? "border-ink/40" : "border-paper/40"}`}
              >
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className="mt-5 px-4 font-body text-base leading-[1.4]">
        {status === "sent" &&
          "Thank you. Your message is on its way, and we’ll reply by email."}
        {status === "invalid" &&
          "Please check your email address and try again."}
        {status === "whatsapp" && (
          <>
            Your message is ready in WhatsApp. Tap send there to deliver it. If
            WhatsApp didn’t open,{" "}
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
            We couldn’t send this directly, so we’ve put your message in your
            email app. Press send there to deliver it. If nothing opened,{" "}
            <a href={links.email} className={statusLinkClassName}>
              open the email
            </a>{" "}
            or{" "}
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={statusLinkClassName}
            >
              send it on WhatsApp
            </a>
            .
          </>
        )}
      </p>
      <button
        type="submit"
        disabled={status === "sending"}
        className="jk-btn mt-5 min-h-12 self-end rounded-sm bg-mint px-5 font-action text-base text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint disabled:opacity-60"
      >
        {status === "sending"
          ? "Sending..."
          : channel === "whatsapp"
            ? "Send on WhatsApp"
            : "Send by email"}
      </button>
    </form>
  );
}
