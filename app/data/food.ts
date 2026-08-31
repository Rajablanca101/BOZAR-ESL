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
  { name: "Spoiled", meanings: "food that has gone bad due to bacteria or time", subsection: "Bad Food", example: "The milk smelled sour — it had spoiled overnight." },
  { name: "Rotten", meanings: "strongly decayed with a bad smell and changed texture", subsection: "Bad Food", example: "The rotten tomatoes filled the kitchen with a terrible smell." },
  { name: "Stale", meanings: "food that has lost its freshness and become dry or hard", subsection: "Bad Food", example: "The crackers tasted stale because the bag wasn't sealed properly." },
  { name: "Moldy", meanings: "food with visible mold (fuzzy growth) on the surface", subsection: "Bad Food", example: "She threw away the moldy bread she found at the back of the cabinet." },
  { name: "Slimy", meanings: "food with a wet, slippery coating — often a sign of spoilage", subsection: "Bad Food", example: "The chicken felt slimy, so she threw it away." },
  { name: "Soggy", meanings: "food that has absorbed too much liquid and become soft and wet", subsection: "Bad Food", example: "The cereal went soggy after sitting in milk too long." },
  { name: "Mushy", meanings: "food that is unpleasantly soft and has lost its texture", subsection: "Bad Food", example: "The overcooked vegetables were mushy and had no flavor." },
  { name: "Gooey", meanings: "food with a thick, sticky, wet texture", subsection: "Bad Food", example: "The cheese sauce was too gooey and stuck to everything." },
  { name: "Rancid", meanings: "fats or oils that have oxidized and developed a sharp, unpleasant smell", subsection: "Bad Food", example: "The butter left out on the counter had gone rancid." },
  { name: "Sour", meanings: "food with a sharp, acidic taste — sometimes a sign of spoilage", subsection: "Bad Food", example: "The cream tasted sour, so we did not use it." },
  { name: "Greasy", meanings: "food covered in or tasting of too much oil or fat", subsection: "Bad Food", example: "The fries were too greasy and left stains on the paper bag." },
  { name: "Watery", meanings: "food with too much water, making it bland or thin", subsection: "Bad Food", example: "The soup was watery and had almost no flavor." },
  { name: "Rubbery", meanings: "food that is tough and chewy in an unpleasant way", subsection: "Bad Food", example: "The overcooked shrimp were rubbery and hard to chew." },
  { name: "Wilted", meanings: "vegetables or greens that have lost freshness and become limp", subsection: "Bad Food", example: "The salad leaves were wilted and looked unappetizing." },
  { name: "Gone bad", meanings: "a general phrase for food that is no longer safe or good to eat", subsection: "Bad Food", example: "Don't eat that — it has gone bad." },
];
