"use client";

import { useEffect, useState } from "react";
import { ui, type Locale } from "@/lib/content";
import { SiteContentProvider } from "@/lib/site-content";
import SmoothScroll from "./SmoothScroll";
import Cursor from "./Cursor";
import Nav from "./Nav";
import Hero from "./Hero";
import Manifesto from "./Manifesto";
import Trust from "./Trust";
import Specialties from "./Specialties";
import Services from "./Services";
import Configurator from "./Configurator";
import Works from "./Works";
import Areas from "./Areas";
import Testimonials from "./Testimonials";
import Process from "./Process";
import B2B from "./B2B";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import ChatAgent from "./ChatAgent";
import Simulator from "./Simulator";
import FinishesSelector from "./FinishesSelector";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function Site({ locale }: { locale: Locale }) {
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [locale]);

  return (
    <SiteContentProvider>
      <SmoothScroll />
      <Cursor />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="site">
        <a className="skip" href="#main">
          {ui[locale].skip}
        </a>
        <Nav locale={locale} />
        <main id="main">
          <Hero locale={locale} />
          <Manifesto locale={locale} />
          <Trust locale={locale} />
          <Specialties locale={locale} />
          <Services locale={locale} />
          <Configurator locale={locale} />
          <Works locale={locale} />
          <Areas locale={locale} />
          <Testimonials locale={locale} />
          <Process locale={locale} />
          <B2B locale={locale} />
          <FAQ locale={locale} />
          <Contact locale={locale} />
          <Simulator locale={locale} />
          <FinishesSelector locale={locale} />
          <BeforeAfterSlider locale={locale} />
        </main>
        <Footer locale={locale} />
        <MobileBar locale={locale} onChat={() => setChatOpen((o) => !o)} />
      </div>
      <ChatAgent locale={locale} open={chatOpen} onOpenChange={setChatOpen} />
    </SiteContentProvider>
  );
}
