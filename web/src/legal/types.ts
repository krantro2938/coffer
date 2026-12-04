/** One legal document in one language. */
export type LegalDocText = { title: string; intro: string; body: React.ReactNode };

/** The three legal documents in one language, with the words around them. */
export type LegalSet = {
  /** "Last updated {date}", the date already written out in this language. */
  updated: (date: string) => string;
  /** The translations (not English or Russian, which both bind): that the English and Russian texts prevail. */
  translated?: React.ReactNode;
  /** The box at the end: where to ask, and the other documents. */
  footer: React.ReactNode;
  terms: LegalDocText;
  privacy: LegalDocText;
  dpa: LegalDocText;
};
