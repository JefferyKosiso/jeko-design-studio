"use client";
import { useRef, useState, type ReactNode } from "react";

/** The studio's Calendly page. Override with NEXT_PUBLIC_BOOKING_URL if it ever changes. */
const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ??
  "https://calendly.com/cd-jeko-co/30min";

/** Opens the booking calendar over the page. Without a booking link it falls back to the contact page. */
export function BookCall({
  children = "Book a call",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!BOOKING_URL)
    return (
      <a href="/contact" className={className}>
        {children}
      </a>
    );

  const show = () => {
    setLoaded(false);
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <>
      <a
        href={BOOKING_URL}
        className={className}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          show();
        }}
      >
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-label="Book a call with JEKO Design Studio"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        className="jk-dialog m-auto h-[min(760px,92dvh)] w-[min(1000px,94vw)] max-w-none overflow-hidden rounded-2xl bg-paper p-0 text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
            <p className="font-display text-xl tracking-[-0.04em]">
              Book a call
            </p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="grid size-11 place-items-center rounded-md text-2xl hover:text-mint"
            >
              ×
            </button>
          </div>
          <div className="relative flex-1">
            {!loaded && (
              <span className="jk-spin absolute left-1/2 top-1/3 size-8 rounded-full border-2 border-mint border-t-transparent" />
            )}
            {open && (
              <iframe
                src={BOOKING_URL}
                title="Choose a time"
                onLoad={() => setLoaded(true)}
                className="absolute inset-0 size-full border-0"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
