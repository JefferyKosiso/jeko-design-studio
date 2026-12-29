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

const studioEmail = "cd.jeko.co@gmail.com";
/** 07069917630 in the international format WhatsApp links need. */
const studioWhatsApp = "2347069917630";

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
  /** The app the message was handed to, with a link in case it didn't open. */
  const [ready, setReady] = useState<{ channel: Channel; link: string }>();

  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const channel: Channel =
      submitter?.getAttribute("value") === "whatsapp" ? "whatsapp" : "email";
    const link = inquiryLinks(event.currentTarget)[channel];
    // Opened straight from the tap so browsers don't block it.
    if (channel === "whatsapp") {
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = link;
    }
    setReady({ channel, link });
  }

  const isLight = variant === "light";
  const fieldClassName = `h-[84px] w-full border-b ${isLight ? "border-ink/60 text-ink placeholder:text-ink/65" : "border-paper/60 text-paper placeholder:text-paper/65"} bg-transparent px-4 font-body text-base tracking-[-0.04em] focus:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-mint/70`;
  const buttonClassName =
    "jk-btn min-h-12 rounded-sm px-6 font-action text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint";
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
      <p role="status" className="mt-5 px-4 font-body text-base leading-[1.4]">
        {ready && (
          <>
            Your message is ready in{" "}
            {ready.channel === "whatsapp" ? "WhatsApp" : "your email app"}.
            Press send there to deliver it. If nothing opened,{" "}
            <a
              href={ready.link}
              {...(ready.channel === "whatsapp" && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className={statusLinkClassName}
            >
              open it here
            </a>
            .
          </>
        )}
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-3 max-sm:flex-col">
        <button
          type="submit"
          value="email"
          className={`${buttonClassName} bg-mint text-paper`}
        >
          Submit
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
