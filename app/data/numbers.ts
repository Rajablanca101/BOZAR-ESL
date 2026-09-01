export interface NumberSection {
  id: string;
  title: string;
  body?: string;
  items?: { label: string; text?: string }[];
  bullets?: string[];
}

export const numberSections: NumberSection[] = [
  {
    id: "cardinals",
    title: "Cardinal Numbers",
    body: "Cardinal numbers express quantity — they answer the question 'how many?'. They are the basic counting numbers.",
    items: [
      { label: "1, 2, 3…", text: "one, two, three, four, five, six, seven, eight, nine, ten" },
      { label: "11–19", text: "eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen" },
      { label: "Tens", text: "twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety" },
      { label: "Compounds", text: "twenty-one, thirty-five, forty-eight (always hyphenate two-digit numbers above 20)" },
      { label: "100", text: "one hundred (not 'a hundred' in formal writing)" },
      { label: "1,000", text: "one thousand" },
      { label: "1,000,000", text: "one million" },
      { label: "1,000,000,000", text: "one billion (US) — in British English, a billion traditionally meant a million million, but US usage now dominates globally" },
    ],
    bullets: [
      "Use commas to separate groups of three digits from the right: 1,000 / 10,000 / 1,000,000",
      "Spell out numbers one through nine in running text; use digits for 10 and above (general rule — style guides vary)",
      "Always spell out a number that begins a sentence, or rewrite the sentence",
    ],
  },
  {
    id: "ordinals",
    title: "Ordinal Numbers",
    body: "Ordinal numbers express position or rank — they answer the question 'which one?' or 'in what order?'.",
    items: [
      { label: "1st", text: "first" },
      { label: "2nd", text: "second" },
      { label: "3rd", text: "third" },
      { label: "4th–9th", text: "fourth, fifth, sixth, seventh, eighth, ninth" },
      { label: "10th–19th", text: "tenth, eleventh, twelfth, thirteenth … nineteenth" },
      { label: "20th, 21st…", text: "twentieth, twenty-first, twenty-second…" },
      { label: "100th", text: "one hundredth" },
    ],
    bullets: [
      "Formed by adding -th to most cardinals: four → fourth, six → sixth",
      "Irregular forms: one → first, two → second, three → third, five → fifth, eight → eighth, nine → ninth, twelve → twelfth",
      "Use ordinals for dates in speech: 'the fifth of March', but write: March 5 (US) or 5 March (UK)",
      "Use ordinals for floors, rankings, centuries: the 21st century, the 3rd floor, she finished 2nd",
    ],
  },
  {
    id: "writing-rules",
    title: "When to Spell Out vs Use Digits",
    body: "Different style guides vary slightly, but the most common rules are:",
    bullets: [
      "Spell out one through nine (or one through ninety-nine in some guides); use digits from 10 (or 100) onward",
      "Always use digits with units of measurement: 5 km, 3 kg, 8 hours",
      "Always use digits with percentages: 45%, not forty-five percent (in most modern style guides)",
      "Spell out any number that starts a sentence — or restructure the sentence",
      "Use digits for dates, times, addresses, and scores: March 5, 9:30 a.m., 42 Oak Street, 3–1",
      "Be consistent: if you use digits for one number in a series, use digits for all — 'we ordered 3 chairs, 12 tables, and 1 sofa'",
    ],
  },
  {
    id: "checks",
    title: "Writing a Check (Cheque)",
    body: "When writing a check, numbers must appear both in digits and written out in full to prevent fraud.",
    items: [
      { label: "Amount in digits", text: "Write in the small box on the right: $1,250.75" },
      { label: "Amount in words", text: "Write on the long line: One thousand two hundred fifty and 75/100" },
      { label: "Cents", text: "Cents are written as a fraction over 100: 'and 75/100' or 'and 75 cents'" },
      { label: "Zero cents", text: "Write 'and 00/100' or 'and no cents'" },
      { label: "Whole dollars", text: "'Five hundred dollars and 00/100'" },
    ],
    bullets: [
      "Capitalize the first word only; no need to capitalize every word",
      "Draw a line after the written amount to fill the rest of the space and prevent alterations",
      "The written words take legal precedence over the digits if there is a discrepancy",
      "Never leave blank space — fill in any unused portion of the line",
    ],
  },
  {
    id: "large-numbers",
    title: "Large Numbers",
    items: [
      { label: "Thousand", text: "1,000 — one thousand" },
      { label: "Ten thousand", text: "10,000 — ten thousand" },
      { label: "Hundred thousand", text: "100,000 — one hundred thousand" },
      { label: "Million", text: "1,000,000 — one million" },
      { label: "Billion", text: "1,000,000,000 — one billion (9 zeros)" },
      { label: "Trillion", text: "1,000,000,000,000 — one trillion (12 zeros)" },
      { label: "Quadrillion", text: "1,000,000,000,000,000 — one quadrillion (15 zeros)" },
    ],
    bullets: [
      "Abbreviations: K = thousand (5K = 5,000), M = million (2M = 2,000,000), B = billion (1.5B = 1,500,000,000)",
      "In formal writing, avoid abbreviations — write 'five million dollars', not '5M dollars'",
      "Use a hyphen when a large number modifies a noun: a two-million-dollar contract",
      "Plurals — hundred/thousand/million/billion do NOT take -s when followed by another number: two hundred people, five thousand cars, three million dollars. They DO take -s when used alone without a number: hundreds of people, thousands of cars, millions of dollars.",
      "Dollar vs dollars — use 'dollar' (singular) when the amount is exactly 1: one dollar, $1. Use 'dollars' (plural) for all other amounts: two dollars, fifty dollars, $1.50 (one dollar and fifty cents). In adjective phrases before a noun, always use the singular with a hyphen: a five-dollar bill, a ten-dollar fee, a two-hundred-dollar deposit.",
    ],
  },
  {
    id: "fractions-decimals",
    title: "Fractions & Decimals",
    body: "Fractions express a part of a whole. Decimals express the same idea using the base-10 system.",
    items: [
      { label: "½", text: "one half — also written 0.5 or 50%" },
      { label: "¼", text: "one quarter / one fourth — also 0.25 or 25%" },
      { label: "¾", text: "three quarters / three fourths — also 0.75 or 75%" },
      { label: "⅓", text: "one third — 0.333…" },
      { label: "⅔", text: "two thirds — 0.666…" },
      { label: "3/8", text: "three eighths — 0.375" },
    ],
    bullets: [
      "Hyphenate fractions used as adjectives: a two-thirds majority, a one-half share",
      "Do not hyphenate fractions used as nouns: 'one third of the class attended'",
      "Use a zero before the decimal point when the value is less than one: 0.5 (not .5) in formal writing",
      "Decimals are read digit by digit after the point: 3.14 = 'three point one four'",
      "Money: $4.99 = 'four dollars and ninety-nine cents' or 'four ninety-nine'",
    ],
  },
  {
    id: "percentages",
    title: "Percentages",
    body: "Percent means 'per hundred'. The symbol % is used with digits; the word 'percent' is used when numbers are spelled out.",
    items: [
      { label: "50%", text: "fifty percent" },
      { label: "3.5%", text: "three point five percent / three and a half percent" },
      { label: "100%", text: "one hundred percent" },
      { label: "0.5%", text: "zero point five percent / half a percent" },
    ],
    bullets: [
      "Use the % symbol with numerals: 45% — not 45 %",
      "Spell out 'percent' when the number is spelled out: 'forty-five percent'",
      "Percentage vs percent: 'a large percentage of students' (noun); 'scores rose 12 percent' (adverb phrase)",
    ],
  },
  {
    id: "exponentials",
    title: "Exponents & Powers",
    body: "An exponent (or power) tells you how many times to multiply a number by itself. Written as a superscript: 2³ means 2 × 2 × 2 = 8.",
    items: [
      { label: "10¹", text: "ten to the power of one = 10" },
      { label: "10²", text: "ten squared = 100" },
      { label: "10³", text: "ten cubed = 1,000" },
      { label: "10⁶", text: "ten to the sixth = 1,000,000 (one million)" },
      { label: "2⁸", text: "two to the eighth power = 256" },
      { label: "5⁰", text: "any number to the power of zero = 1" },
    ],
    bullets: [
      "Reading: 4³ = 'four to the power of three' or 'four cubed' = 64",
      "Squared always means to the power of 2; cubed means to the power of 3",
      "Scientific notation uses powers of ten: 3.5 × 10⁴ = 35,000",
      "Negative exponents mean division: 10⁻² = 1/100 = 0.01",
    ],
  },
  {
    id: "roman-numerals",
    title: "Roman Numerals",
    body: "Roman numerals use letters to represent values. Still used for clock faces, outlines, movie sequels, and formal documents.",
    items: [
      { label: "I", text: "1" },
      { label: "V", text: "5" },
      { label: "X", text: "10" },
      { label: "L", text: "50" },
      { label: "C", text: "100" },
      { label: "D", text: "500" },
      { label: "M", text: "1,000" },
      { label: "Examples", text: "IV = 4, IX = 9, XIV = 14, XL = 40, XC = 90, MMXXIV = 2024" },
    ],
    bullets: [
      "A smaller numeral before a larger one means subtraction: IV = 5 − 1 = 4",
      "A smaller numeral after a larger one means addition: VI = 5 + 1 = 6",
      "No more than three identical numerals in a row: III = 3, but 4 is IV (not IIII)",
    ],
  },
  {
    id: "dates-times",
    title: "Numbers in Dates & Times",
    items: [
      { label: "US date format", text: "Month/Day/Year — March 5, 2024 or 3/5/2024" },
      { label: "UK date format", text: "Day/Month/Year — 5 March 2024 or 5/3/2024" },
      { label: "ISO standard", text: "Year-Month-Day — 2024-03-05 (used internationally)" },
      { label: "12-hour clock", text: "9:30 a.m. / 9:30 p.m. (use lowercase with periods, or AM/PM in caps)" },
      { label: "24-hour clock", text: "09:30 / 21:30 (no a.m./p.m. needed)" },
      { label: "On the hour", text: "'at three o'clock' or '3:00 p.m.' — not '3:00 o'clock'" },
    ],
    bullets: [
      "Decades: the 1990s (no apostrophe before s) — or 'the nineties'",
      "Centuries: the 21st century (ordinal, lowercase)",
      "Years spanning two millennia: write in full — 'from 1998 to 2003', not '1998–03'",
    ],
  },
];
