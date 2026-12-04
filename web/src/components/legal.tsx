import { Suspense, use, useEffect } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { LEGAL_UPDATED } from "@/lib/contact";
import { useI18n, type Lang } from "@/lib/i18n";
import en from "@/legal/en";
import type { LegalSet } from "@/legal/types";

// English and Russian are the texts that bind; the others are translations. Each loads only for whoever reads it.
const loaders: Record<Exclude<Lang, "en">, () => Promise<{ default: LegalSet }>> = {
  de: () => import("@/legal/de"),
  es: () => import("@/legal/es"),
  nl: () => import("@/legal/nl"),
  ru: () => import("@/legal/ru"),
  zh: () => import("@/legal/zh"),
};
const loaded = new Map<Lang, Promise<LegalSet>>();

function useLegal(lang: Lang): LegalSet {
  if (lang === "en") return en;
  let p = loaded.get(lang);
  if (!p) {
    p = loaders[lang]().then((m) => m.default);
    loaded.set(lang, p);
  }
  return use(p);
}

/** The terms, the privacy policy or the data processing agreement, in the reader's language. */
export function LegalDoc({ which }: { which: "terms" | "privacy" | "dpa" }) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <Suspense fallback={<main className="flex-1" />}>
        <Doc which={which} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}

function Doc({ which }: { which: "terms" | "privacy" | "dpa" }) {
  const { lang } = useI18n();
  const set = useLegal(lang);
  const doc = set[which];
  // The page draws after the router has tried to scroll, so a link to a clause (the footer's "Refunds") is followed here.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  const date = new Date(`${LEGAL_UPDATED}T12:00:00Z`).toLocaleDateString(lang, {
    dateStyle: "long",
  });
  return (
    <main lang={lang} className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-medium text-balance sm:text-5xl">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{set.updated(date)}</p>
      {set.translated && (
        <p className="mt-4 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
          {set.translated}
        </p>
      )}
      <p className="mt-6 text-lg text-pretty text-muted-foreground">{doc.intro}</p>
      <div className="mt-12 grid gap-10">{doc.body}</div>
      <p className="mt-12 rounded-2xl bg-secondary p-5 text-sm text-secondary-foreground">
        {set.footer}
      </p>
    </main>
  );
}
