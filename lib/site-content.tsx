"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  brand as defaultBrand,
  hero as defaultHero,
  faq as defaultFaq,
  works as defaultWorks,
  configurator as defaultConfigurator,
  type Locale,
} from "./content";

type SiteContent = {
  brand: typeof defaultBrand;
  hero: typeof defaultHero;
  faq: typeof defaultFaq;
  works: typeof defaultWorks;
  configurator: typeof defaultConfigurator;
};

const defaults: SiteContent = {
  brand: defaultBrand,
  hero: defaultHero,
  faq: defaultFaq,
  works: defaultWorks,
  configurator: defaultConfigurator,
};

const SiteContentContext = createContext<SiteContent>(defaults);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaults);

  useEffect(() => {
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => {
        if (!data) return;

        const settings = data.settings;
        const heroData = data.hero;
        const faqData = data.faq;
        const worksData = data.works;

        const next: SiteContent = { ...defaults };

        if (settings) {
          const phone = settings.phone || defaults.brand.phone;
          next.brand = {
            ...defaults.brand,
            phone,
            phoneRaw: phone.replace(/[^\d]/g, ""),
            email: settings.email || defaults.brand.email,
          };
          if (settings.zone) {
            next.brand.zone = {
              es: settings.zone,
              en: defaults.brand.zone.en,
            };
          }
        }

        if (heroData) {
          next.hero = {
            ...defaults.hero,
            eyebrow: heroData.eyebrow
              ? { es: heroData.eyebrow, en: defaults.hero.eyebrow.en }
              : defaults.hero.eyebrow,
            title1: heroData.title1
              ? { es: heroData.title1, en: defaults.hero.title1.en }
              : defaults.hero.title1,
            title2: heroData.title2
              ? { es: heroData.title2, en: defaults.hero.title2.en }
              : defaults.hero.title2,
            sub: heroData.sub
              ? { es: heroData.sub, en: defaults.hero.sub.en }
              : defaults.hero.sub,
            primary: heroData.primary
              ? { es: heroData.primary, en: defaults.hero.primary.en }
              : defaults.hero.primary,
            secondary: heroData.secondary
              ? { es: heroData.secondary, en: defaults.hero.secondary.en }
              : defaults.hero.secondary,
            badge: heroData.badge
              ? { es: heroData.badge, en: defaults.hero.badge.en }
              : defaults.hero.badge,
            hint: heroData.hint
              ? { es: heroData.hint, en: defaults.hero.hint.en }
              : defaults.hero.hint,
          };
        }

        if (faqData && Array.isArray(faqData.items) && faqData.items.length > 0) {
          next.faq = {
            ...defaults.faq,
            items: faqData.items.map((item: { q: string; a: string }) => ({
              q: { es: item.q, en: item.q },
              a: { es: item.a, en: item.a },
            })),
          };
        }

        if (worksData && Array.isArray(worksData.works) && worksData.works.length > 0) {
          next.works = worksData.works;
        }

        setContent(next);
      })
      .catch(() => {});
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
