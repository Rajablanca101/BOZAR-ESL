export interface FoodEntry {
  name: string;
  meanings: string;
  subsection: string;
  example?: string;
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
  { name: "Spoiled", meanings: "general term for food that has gone bad due to bacteria or time — can apply to any food (milk, meat, leftovers)", subsection: "Bad Food", example: "The milk smelled sour — it had spoiled overnight." },
  { name: "Rancid", meanings: "specifically for fats and oils that have oxidized and developed a sharp, unpleasant smell — butter, nuts, cooking oil", subsection: "Bad Food", example: "The butter left out on the counter had gone rancid." },
  { name: "Moldy", meanings: "food that has visible mold (fuzzy growth) on the surface — bread, cheese, fruit", subsection: "Bad Food", example: "She threw away the moldy bread she found at the back of the cabinet." },
  { name: "Stale", meanings: "food that has lost its freshness and become dry or hard, but is not necessarily unsafe — bread, crackers, chips", subsection: "Bad Food", example: "The crackers tasted stale because the bag wasn't sealed properly." },
  { name: "Rotten", meanings: "strongly decayed, often with a bad smell and changed texture — usually fruit, vegetables, or meat at an advanced stage", subsection: "Bad Food", example: "The rotten tomatoes filled the kitchen with a terrible smell." },
  { name: "Overripe", meanings: "fruit or vegetable that is past its peak ripeness — still edible but soft, very sweet, or mushy (e.g. overripe banana)", subsection: "Bad Food", example: "She used the overripe bananas to make banana bread." },
];
