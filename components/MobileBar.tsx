"use client";

import { useState } from "react";
import { contact, ui, type Locale } from "@/lib/content";
import { waLink } from "@/lib/links";
import { useSiteContent } from "@/lib/site-content";
import ChatAgent from "./ChatAgent";

export default function MobileBar({ locale }: { locale: Locale }) {
  const { brand } = useSiteContent();
  const [open, setOpen] = useState(false);
  const isEs = locale === "es";
  const msg =
    locale === "es"
      ? "Hola Decoplast, quiero pedir presupuesto para una obra."
      : "Hi Decoplast, I'd like a quote for some work.";

  return (
    <>
      <a
        className="wa-fab"
        href={waLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3Z"
          />
        </svg>
      </a>

      <div className="mobile-bar">
        <a
          className="mobile-bar__btn mobile-bar__btn--wa"
          href={waLink(msg)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{ui[locale].whatsapp}</span>
        </a>
        <a
          className="mobile-bar__btn mobile-bar__btn--chat"
          href="javascript:void(0)"
          onClick={() => setOpen((o) => !o)}
          aria-label={isEs ? "Abrir chat Decoplast" : "Open Decoplast chat"}
        >
          <span>{ui[locale].chat}</span>
        </a>
        <a
          className="mobile-bar__btn mobile-bar__btn--call"
          href={`tel:${brand.phoneRaw}`}
        >
          <span>{contact.callCta[locale]}</span>
          <span className="mono">{brand.phone}</span>
        </a>
      </div>

      {open && <ChatAgent locale={locale} open={true} onOpenChange={setOpen} />}
    </>
  );
}
