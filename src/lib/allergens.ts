export const ALLERGENS = {
  pea: [/\bpea(s)?\b/i, /\bpea[-\s]?protein\b/i, /\bpisum sativum\b/i, /\bpea[-\s]?isolate\b/i],
  bean: [
    /\bbean(s)?\b/i, /\bharicot\b/i, /\bnavy bean\b/i, /\bkidney bean\b/i, /\bblack bean\b/i,
    /\bpinto\b/i, /\bchickpea(s)?\b/i, /\bgarbanzo\b/i
  ],
  lentil: [/\blentil(s)?\b/i],
  soya: [/\bsoya\b/i, /\bsoy\b/i, /\bsoy[-\s]?lecithin\b/i, /\bsoy[-\s]?protein\b/i, /\btofu\b/i, /\btempeh\b/i],
  peanut: [/\bpeanut(s)?\b/i, /\bgroundnut(s)?\b/i, /\barachis hypogaea\b/i, /\bpeanut[-\s]?oil\b/i],
};

export type AllergenKey = keyof typeof ALLERGENS;

export function detectAllergens(ingredientsText: string) {
  const findings: Record<AllergenKey, string[]> = { pea: [], bean: [], lentil: [], soya: [], peanut: [] };
  const text = ingredientsText ?? '';
  Object.entries(ALLERGENS).forEach(([key, patterns]) => {
    patterns.forEach((re) => {
      const m = text.match(re);
      if (m) findings[key as AllergenKey].push(m[0]);
    });
  });
  return findings;
}
