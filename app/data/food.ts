export interface FoodEntry {
  name: string;
  meanings: string;
  subsection: string;
}

export const food: FoodEntry[] = [
  { name: "cinnamon", meanings: "a sweet, warm spice made from tree bark", subsection: "Spices and Fish" },
  { name: "nutmeg", meanings: "a warm, slightly sweet spice used in baking", subsection: "Spices and Fish" },
  { name: "cumin", meanings: "an earthy spice common in stews and curries", subsection: "Spices and Fish" },
  { name: "turmeric", meanings: "a bright yellow spice with an earthy flavor", subsection: "Spices and Fish" },
  { name: "paprika", meanings: "a mild spice made from dried red peppers", subsection: "Spices and Fish" },
  { name: "salmon", meanings: "a pink, oily fish rich in omega-3", subsection: "Spices and Fish" },
  { name: "cod", meanings: "a mild, flaky white fish", subsection: "Spices and Fish" },
  { name: "tuna", meanings: "a firm, meaty fish often eaten grilled or raw", subsection: "Spices and Fish" },
  { name: "trout", meanings: "a freshwater fish with delicate flavor", subsection: "Spices and Fish" },
  { name: "sardine", meanings: "a small, oily fish often eaten canned", subsection: "Spices and Fish" },
];
