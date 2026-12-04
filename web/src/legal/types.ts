/** One legal document in one language. */
export type LegalDocText = { title: string; intro: string; body: React.ReactNode }

/** The three legal documents in one language, with the words around them. */
export type LegalSet = {
  /** "Last updated {date}", the date already written out in this language. */
  updated: (date: string) => string
  /** Every language but English: that this is a translation and the English text prevails. */
  translated?: React.ReactNode
  /** The box at the end: where to ask, and the other documents. */
  footer: React.ReactNode
  terms: LegalDocText
  privacy: LegalDocText
  dpa: LegalDocText
}
