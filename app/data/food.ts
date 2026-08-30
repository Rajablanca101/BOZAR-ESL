export interface FoodEntry {
  name: string;
  meanings: string;
  subsection: string;
}

export const food: FoodEntry[] = [
  { name: "cinnamon", meanings: "a sweet, warm spice made from tree bark", subsection: "Spices" },
  { name: "nutmeg", meanings: "a warm, slightly sweet spice used in baking", subsection: "Spices" },
  { name: "cumin", meanings: "an earthy spice common in stews and curries", subsection: "Spices" },
  { name: "turmeric", meanings: "a bright yellow spice with an earthy flavor", subsection: "Spices" },
  { name: "paprika", meanings: "a mild spice made from dried red peppers", subsection: "Spices" },
  { name: "salmon", meanings: "a pink, oily fish rich in omega-3", subsection: "Fish" },
  { name: "cod", meanings: "a mild, flaky white fish", subsection: "Fish" },
  { name: "tuna", meanings: "a firm, meaty fish often eaten grilled or raw", subsection: "Fish" },
  { name: "trout", meanings: "a freshwater fish with delicate flavor", subsection: "Fish" },
  { name: "sardine", meanings: "a small, oily fish often eaten canned", subsection: "Fish" },
];
