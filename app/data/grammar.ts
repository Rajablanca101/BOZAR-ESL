export interface GrammarVerb {
  phrase: string;
  example: string;
}

export interface GrammarExample {
  label?: string;
  text?: string;
}

export interface GrammarSubsection {
  title?: string;
  body?: string;
  items?: GrammarExample[];
  bullets?: string[];
}

export interface GrammarTopic {
  id: string;
  title: string;
  verbs?: GrammarVerb[];
  subsections?: GrammarSubsection[];
}

export const grammarTopics: GrammarTopic[] = [
  {
    id: "to-verb",
    title: "TO + VERB",
    verbs: [
      { phrase: "Admit to", example: "She admitted to cheating on the exam." },
      { phrase: "Adjust to", example: "He had to adjust to living in a new country." },
      { phrase: "Agree to", example: "They agreed to reducing the budget." },
      { phrase: "Apologize to", example: "She apologized to her friend for being late." },
      { phrase: "Be accustomed to", example: "I am accustomed to waking up early." },
      { phrase: "Be committed to", example: "They are committed to helping the community." },
      { phrase: "Be devoted to", example: "She is devoted to caring for her parents." },
      { phrase: "Be opposed to", example: "The group is opposed to changing the policy." },
      { phrase: "Be used to", example: "He is used to working long hours." },
      { phrase: "Confess to", example: "He confessed to stealing the money." },
      { phrase: "Contribute to", example: "Her ideas contributed to improving the project." },
      { phrase: "Devote to", example: "She devotes her time to volunteering at the shelter." },
      { phrase: "Look forward to", example: "I look forward to meeting you soon." },
      { phrase: "Object to", example: "The committee objected to adding more members." },
      { phrase: "React to", example: "He reacted to hearing the news with surprise." },
      { phrase: "Resign to", example: "He resigned himself to losing the competition." },
      { phrase: "Respond to", example: "She responded to receiving the letter quickly." },
      { phrase: "Return to", example: "She returned to studying after a short break." },
      { phrase: "Adapt to", example: "The team adapted to working remotely." },
      { phrase: "Add to", example: "His comments added to clarifying the issue." },
      { phrase: "Adhere to", example: "They adhere to following the guidelines strictly." },
      { phrase: "Consent to", example: "She consented to sharing her data for the research." },
      { phrase: "Commit to", example: "She committed to exercising every day." },
      { phrase: "Dedicate to", example: "He dedicated his life to teaching." },
      { phrase: "Refer to", example: "He referred to consulting the manual for instructions." },
      { phrase: "Relate to", example: "The lecture related to understanding cultural differences." },
      { phrase: "Reply to", example: "She replied to receiving the invitation with enthusiasm." },
      { phrase: "Resort to", example: "He resorted to asking for help when he got stuck." },
      { phrase: "Stick to", example: "They stuck to following the original plan." },
      { phrase: "Surrender to", example: "The rebels surrendered to being captured." },
      { phrase: "Testify to", example: "She testified to seeing the suspect at the scene." },
      { phrase: "Turn to", example: "He turned to reading as a way to relax." },
      { phrase: "Yield to", example: "He yielded to taking the advice of his mentor." },
      { phrase: "Submit to", example: "She submitted to working under the new management." },
      { phrase: "Succumb to", example: "He succumbed to eating the cake despite his diet." },
      { phrase: "Subscribe to", example: "She subscribes to believing in positive thinking." },
      { phrase: "Switch to", example: "He switched to using a different software." },
      { phrase: "Transition to", example: "They transitioned to working from home smoothly." },
      { phrase: "Lead to", example: "His actions led to causing more problems." },
      { phrase: "Revert to", example: "The project reverted to using the old methods." },
      { phrase: "Build on", example: "They contributed to building the community center." },
    ],
  },
  {
    id: "plural",
    title: "PLURAL",
    subsections: [
      {
        body: "When subjects are joined by \"and\" they are treated as plural.",
        items: [
          { label: "John and Mary are going to the concert.", text: "\"John and Mary\" is a plural subject, so \"are\" is plural." },
          { label: "The dog and the cat play together.", text: "Forms a plural subject." },
        ],
      },
      {
        title: "Exceptions",
        body: "When subjects refer to a single entity:",
        items: [
          { label: "Peanut butter and jelly is my favorite sandwich.", text: "Treated as one idea — verb is singular." },
        ],
      },
    ],
  },
  {
    id: "singular",
    title: "SINGULAR",
    subsections: [
      {
        title: "Indefinite Pronouns",
        body: "Most indefinite pronouns are singular.",
        items: [
          { label: "Anyone", text: "Anyone is welcome to join the meeting." },
          { label: "Everyone", text: "Everyone has a role to play." },
          { label: "Somebody", text: "Somebody left their bag on the chair." },
          { label: "Nobody", text: "Nobody knows the answer." },
          { label: "Each", text: "Each student has a textbook." },
          { label: "One", text: "One of the windows is broken." },
        ],
      },
      {
        title: "Exceptions",
        body: "None, all, some, most, any can be singular or plural:",
        items: [
          { label: "None of the information is accurate. (Singular)" },
          { label: "None of the documents are missing. (Plural)" },
          { label: "All of the cake is gone. (Singular)" },
          { label: "All of the cakes are gone. (Plural)" },
        ],
      },
      {
        title: "Collective Nouns",
        body: "Treated as singular when group acts as one unit, plural when members act separately.",
        items: [
          { label: "The team is winning the game." },
          { label: "The committee has made its decision." },
          { label: "The team are arguing among themselves." },
          { label: "The committee were divided in their opinions." },
        ],
      },
      {
        title: "Specific Words",
        body: "Athletics, economics, mathematics, and news are singular despite plural form.",
        items: [
          { label: "Athletics is a popular sport." },
          { label: "Economics has a significant impact." },
          { label: "Mathematics is essential for science." },
          { label: "The news is very interesting today." },
        ],
      },
      {
        title: "Titles, Company Names, Words as Words, Gerunds",
        body: "All treated as singular.",
        items: [
          { label: "\"The Chronicles of Narnia\" is a popular book series." },
          { label: "Microsoft is a leading technology company." },
          { label: "The word 'apple' is a noun." },
          { label: "Swimming in the ocean is a fun activity." },
        ],
      },
    ],
  },
  {
    id: "apostrophe",
    title: "APOSTROPHE",
    subsections: [
      {
        title: "Joint Possession",
        body: "Add apostrophe and 's' only to the last name.",
        items: [
          { label: "John and Mary's house" },
          { label: "Tom and Jerry's cartoon" },
          { label: "Sarah and Mike's wedding" },
        ],
        bullets: ["Individual possession: John's and Mary's houses (each owns separately)"],
      },
      {
        title: "Compound Nouns — Closed Form",
        body: "Add 's to the end of the compound noun.",
        items: [
          { label: "Passersby's attention" },
          { label: "Toothbrushes' bristles" },
        ],
      },
      {
        title: "Compound Nouns — Hyphenated",
        body: "Add 's to the end of the last word.",
        items: [
          { label: "Mother-in-law's advice" },
          { label: "Editor-in-chief's decision" },
        ],
      },
      {
        title: "Compound Nouns — Open Form",
        body: "Add 's to the end of the last word.",
        items: [
          { label: "Ice cream's popularity" },
          { label: "Post offices' hours" },
        ],
      },
      {
        title: "Plural of Abbreviations",
        body: "Simply add 's — no apostrophe.",
        items: [
          { label: "CDs (plural of CD)" },
          { label: "VIPs (plural of VIP)" },
          { label: "FAQs (plural of FAQ)" },
        ],
        bullets: ["Incorrect: CD's, VIP's — apostrophe is not used for plurals"],
      },
      {
        title: "Plural of Words Mentioned as Words",
        body: "Use an apostrophe to clarify you mean the word itself.",
        items: [
          { label: "Mind your p's and q's." },
          { label: "There are too many i's in this word." },
          { label: "There are several a's in the text." },
        ],
      },
    ],
  },
  {
    id: "adjectives",
    title: "ADJECTIVES",
    subsections: [
      {
        title: "Position",
        body: "Adjectives appear before the noun or after linking verbs (be, seem, become).",
        items: [
          { label: "The tall building stood out." },
          { label: "The building is tall." },
        ],
      },
      {
        title: "Types",
        body: "",
        items: [
          { label: "Descriptive: A noisy party kept everyone awake." },
          { label: "Quantitative: Three apples were on the table." },
          { label: "Possessive: My car is parked outside." },
          { label: "Demonstrative: This house is beautiful." },
          { label: "Indefinite: Some people prefer tea." },
          { label: "Nouns as adjectives: Apple pie, bus stop, chicken soup." },
        ],
      },
      {
        title: "Order of Multiple Adjectives",
        body: "Quantity → quality → size → age → shape → color → origin → material → purpose.",
        items: [
          { label: "Two small old wooden chairs" },
          { label: "A beautiful long red silk dress" },
        ],
      },
      {
        title: "Comparative and Superlative",
        body: "",
        items: [
          { label: "Comparative: She is taller than her brother." },
          { label: "Comparative: This book is more interesting." },
          { label: "Superlative: He is the tallest person in the room." },
          { label: "Superlative: This is the most exciting movie." },
        ],
      },
      {
        title: "Articles as Adjectives",
        body: "The (definite), a/an (indefinite).",
        items: [
          { label: "The book on the table is mine." },
          { label: "I saw a cat in the garden." },
        ],
      },
    ],
  },
  {
    id: "adverb",
    title: "ADVERB",
    subsections: [
      {
        title: "Modifying Verbs",
        body: "Describes how, when, where, or to what extent an action is performed.",
        items: [
          { label: "How: She sings beautifully." },
          { label: "When: He will arrive tomorrow." },
          { label: "Where: The children played outside." },
          { label: "Degree: She almost missed the bus." },
        ],
      },
      {
        title: "Modifying Adjectives",
        items: [
          { label: "The movie was incredibly interesting." },
          { label: "She is very talented." },
        ],
      },
      {
        title: "Modifying Other Adverbs",
        items: [
          { label: "He runs extremely fast." },
          { label: "She completed the task quite efficiently." },
        ],
      },
      {
        title: "Answering Questions",
        items: [
          { label: "When? Tomorrow, soon, yesterday." },
          { label: "Where? Here, there, everywhere." },
          { label: "How? Quickly, carefully, loudly." },
          { label: "Why? Therefore, thus." },
          { label: "To what degree? Very, quite, almost." },
        ],
      },
      {
        title: "Not and Never",
        body: "Both are adverbs. 'Not' negates; 'never' means at no time.",
        items: [
          { label: "She is not going to the party." },
          { label: "I have never seen that movie." },
          { label: "She is never late." },
        ],
      },
      {
        title: "Good vs. Well / Bad vs. Badly",
        body: "Good and bad are adjectives; well and badly are adverbs.",
        items: [
          { label: "She did a good job. (adjective)" },
          { label: "She sings well. (adverb)" },
          { label: "That was a bad decision. (adjective)" },
          { label: "She performed badly on the test. (adverb)" },
        ],
      },
      {
        title: "Nouns After Prepositions",
        body: "Prepositions are followed by nouns or gerunds (-ing forms).",
        items: [
          { label: "I am interested in reading." },
          { label: "She succeeded in finishing the project." },
        ],
      },
    ],
  },
  {
    id: "modifiers",
    title: "MODIFIERS",
    subsections: [
      {
        title: "Limiting Modifiers",
        body: "Place directly before the word they modify (only, just, almost, even, merely, simply).",
        items: [
          { label: "Only she knows the answer." },
          { label: "I just completed the project." },
          { label: "They almost missed the train." },
        ],
      },
      {
        title: "Types",
        items: [
          { label: "Quantifiers: Few people attended." },
          { label: "Restricting: The last train has departed." },
          { label: "Degree adverbs: She is extremely happy." },
        ],
      },
      {
        title: "Avoiding Misplacement",
        items: [
          { label: "Incorrect: She almost drove the car for five hours a day." },
          { label: "Correct: She drove the car for almost five hours a day." },
        ],
      },
    ],
  },
  {
    id: "infinitives",
    title: "INFINITIVES (Split)",
    subsections: [
      {
        title: "When to Avoid",
        body: "Avoid when splitting makes the sentence awkward or unclear.",
        items: [
          { label: "Awkward: To easily understand the concept." },
          { label: "Better: To understand the concept easily." },
        ],
      },
      {
        title: "When Acceptable",
        body: "Acceptable when it adds emphasis or reads more naturally.",
        items: [
          { label: "To boldly go where no one has gone before." },
          { label: "To carefully consider all options." },
        ],
      },
    ],
  },
  {
    id: "semicolon",
    title: "SEMICOLON",
    subsections: [
      {
        title: "With Conjunctive Adverb",
        body: "Semicolon before the adverb, comma after.",
        items: [
          { label: "I forgot my umbrella; therefore, I got soaked." },
          { label: "She was tired; however, she went out." },
        ],
      },
      {
        title: "With Transitional Phrase",
        body: "Semicolon before the phrase, comma after.",
        items: [
          { label: "We finished early; for example, two weeks ahead of schedule." },
          { label: "The company is expanding; in addition, it plans new offices." },
        ],
      },
      {
        title: "Alone (Closely Related Clauses)",
        items: [
          { label: "He was tired; he stayed up late to finish." },
          { label: "The sun was setting; the sky turned orange." },
        ],
      },
      {
        title: "Complex Lists",
        body: "Use semicolons when list items contain commas.",
        items: [
          { label: "Attendees came from Paris, France; Berlin, Germany; and Tokyo, Japan." },
        ],
      },
    ],
  },
  {
    id: "no-semicolon",
    title: "NO SEMICOLON",
    subsections: [
      {
        items: [
          { label: "With dependent clause", text: "Incorrect: She likes to read; because they provide knowledge. → Correct: She likes to read because they provide knowledge." },
          { label: "Instead of comma + conjunction", text: "Incorrect: I wanted to go; but it rained. → Correct: I wanted to go, but it rained." },
          { label: "Simple list", text: "Incorrect: apples; oranges; bananas → Correct: apples, oranges, and bananas." },
          { label: "Unrelated clauses", text: "Incorrect: She enjoys hiking; it's a sunny day. → Use 'because' instead." },
          { label: "Single item", text: "Incorrect: I only need one thing; apples. → Correct: I only need one thing: apples." },
        ],
      },
    ],
  },
  {
    id: "who-whom-whose",
    title: "WHO, WHOM, WHOSE",
    subsections: [
      {
        title: "Who (Subject)",
        items: [
          { label: "The person who called you is waiting." },
          { label: "She is the one who won the award." },
        ],
      },
      {
        title: "Whom (Object)",
        items: [
          { label: "The person whom I spoke to was helpful." },
          { label: "She is the one whom they invited." },
        ],
      },
      {
        title: "Whose (Possession)",
        items: [
          { label: "The author whose book was published will be speaking." },
          { label: "The family whose house is on the corner is moving." },
        ],
      },
      {
        title: "In Questions",
        items: [
          { label: "Who is coming to the party? (subject)" },
          { label: "Whom did you see at the event? (object)" },
        ],
      },
      {
        title: "With Infinitives",
        items: [
          { label: "She asked whom to contact." },
          { label: "It is unclear whom to trust." },
        ],
      },
      {
        title: "Avoid Which/That for People",
        items: [
          { label: "Incorrect: The woman which I met is coming. → Correct: The woman whom I met is coming." },
        ],
      },
    ],
  },
  {
    id: "i-vs-me",
    title: "I VS ME",
    subsections: [
      {
        title: "I (Subject)",
        items: [
          { label: "I went to the store." },
          { label: "John and I are going to the meeting." },
        ],
      },
      {
        title: "Me (Object)",
        items: [
          { label: "She saw me at the party." },
          { label: "He gave the book to me." },
        ],
      },
      {
        title: "Common Mistakes",
        items: [
          { label: "Incorrect: The teacher gave it to John and I. → Correct: to John and me." },
          { label: "Incorrect: Me and Sarah went to the concert. → Correct: Sarah and I." },
          { label: "Incorrect: It's a secret between you and I. → Correct: between you and me." },
        ],
      },
      {
        title: "Appositives",
        body: "Appositive and the word it refers to must be in the same case.",
        items: [
          { label: "My friend, Sarah, is coming over. (correct)" },
          { label: "My friend, her, is coming over. (incorrect)" },
        ],
      },
      {
        title: "Than/As Comparisons",
        items: [
          { label: "She is taller than I (am). / She is taller than me." },
          { label: "He is as tall as I (am). / He is as tall as me." },
        ],
      },
      {
        title: "Infinitive Constructions",
        body: "Use objective case for subjects/objects of infinitives.",
        items: [
          { label: "Correct: She wants me to go." },
          { label: "Incorrect: She wants I to go." },
        ],
      },
    ],
  },
  {
    id: "possessive-gerund",
    title: "POSSESSIVE + GERUND",
    subsections: [
      {
        title: "Possessive Nouns",
        body: "Add apostrophe + 's before the gerund.",
        items: [
          { label: "John's going to the conference was unexpected." },
          { label: "The company's expanding into new markets is exciting." },
        ],
      },
      {
        title: "Possessive Pronouns",
        body: "Use my, your, his, her, its, our, their before the gerund.",
        items: [
          { label: "Correct: I appreciate your helping with the project." },
          { label: "Incorrect: I appreciate you helping with the project." },
          { label: "Correct: Sarah's making dinner was a surprise." },
          { label: "Incorrect: Sarah making dinner was a surprise." },
        ],
      },
    ],
  },
  {
    id: "comma",
    title: "COMMA",
    subsections: [
      {
        title: "Non-Restrictive Adjective Phrases",
        body: "Set off with commas — adds extra info.",
        items: [
          { label: "My brother, who lives in New York, is visiting us." },
        ],
      },
      {
        title: "Restrictive Adjective Phrases",
        body: "No commas — essential to meaning.",
        items: [
          { label: "The book that you gave me is on the shelf." },
          { label: "The student wearing the blue jacket is my cousin." },
        ],
      },
      {
        title: "Non-Restrictive Appositives",
        items: [
          { label: "My friend, a talented musician, will perform tonight." },
          { label: "Mr. Smith, the manager, is retiring." },
        ],
      },
      {
        title: "Restrictive Appositives",
        body: "No commas needed.",
        items: [
          { label: "The poet Robert Frost wrote many famous poems." },
        ],
      },
      {
        title: "Parenthetical Expressions",
        body: "Set off with commas.",
        items: [
          { label: "The conference, as you know, was rescheduled." },
          { label: "We will visit the museum, if it's open, during our trip." },
        ],
      },
    ],
  },
  {
    id: "no-comma",
    title: "NO COMMA",
    subsections: [
      {
        title: "Two Words or Phrases with Coordinating Conjunction",
        items: [
          { label: "She bought apples and oranges. (no comma)" },
          { label: "We visited the museum and the zoo." },
        ],
      },
      {
        title: "Comma Splices",
        items: [
          { label: "Incorrect: I wanted to go, it was raining. → Correct: ...but it was raining. or use semicolon." },
        ],
      },
      {
        title: "Between Subject and Verb",
        items: [
          { label: "Incorrect: The cat, is sleeping. → Correct: The cat is sleeping." },
        ],
      },
      {
        title: "Essential Clauses",
        items: [
          { label: "Incorrect: The book, that you lent me, is on the table. → Correct: The book that you lent me is on the table." },
        ],
      },
      {
        title: "Correct Uses",
        items: [
          { label: "Dates: She was born on June 5, 1990, in Paris." },
          { label: "Addresses: 123 Maple Street, Springfield, Illinois." },
          { label: "Direct address: Maria, could you help me?" },
          { label: "Series: apples, oranges, and bananas." },
        ],
      },
    ],
  },
  {
    id: "colon",
    title: "COLON",
    subsections: [
      {
        title: "Introduce a List",
        items: [
          { label: "She needs to buy: eggs, milk, bread, and cheese." },
        ],
      },
      {
        title: "Introduce an Appositive",
        items: [
          { label: "He brought the only thing he valued: his grandfather's watch." },
        ],
      },
      {
        title: "Introduce a Quotation",
        items: [
          { label: "The sign read: \"No parking allowed after 6 PM.\"" },
        ],
      },
      {
        title: "Introduce a Summary",
        items: [
          { label: "There is one thing she can't stand: dishonesty." },
          { label: "He had one goal: to win the championship." },
        ],
      },
      {
        title: "Important Rule",
        body: "The clause before the colon must be a complete independent clause. Do not use a colon directly after a verb or preposition.",
        items: [
          { label: "Incorrect: The ingredients include: eggs, milk, flour." },
          { label: "Correct: The ingredients include eggs, milk, and flour." },
        ],
      },
    ],
  },
  {
    id: "quotation",
    title: "QUOTATION MARKS",
    subsections: [
      {
        title: "Direct Quotations",
        body: "Use quotation marks to enclose the exact words of a speaker or writer.",
        items: [
          { label: "She said, \"I will be there at noon.\"" },
          { label: "\"The early bird catches the worm,\" he reminded us." },
        ],
      },
      {
        title: "Titles of Short Works",
        body: "Use for articles, short stories, poems, songs, and episodes.",
        items: [
          { label: "I read \"The Tell-Tale Heart\" last night." },
          { label: "My favorite song is \"Bohemian Rhapsody.\"" },
        ],
      },
      {
        title: "Colons and Semicolons",
        body: "Always placed outside closing quotation marks.",
        items: [
          { label: "She called it \"a masterpiece\"; I disagreed." },
          { label: "He described it as \"unforgettable\": the trip changed his life." },
        ],
      },
      {
        title: "Question Marks and Exclamation Points",
        body: "Place inside if part of the quoted material; outside if not.",
        items: [
          { label: "She asked, \"Are you coming?\"" },
          { label: "Did she really say \"I don't care\"?" },
        ],
      },
      {
        title: "Blended Quotations",
        body: "When a quotation is blended into a sentence, no comma is needed.",
        items: [
          { label: "He said the meeting was \"absolutely necessary.\"" },
          { label: "The report described conditions as \"deeply troubling.\"" },
        ],
      },
      {
        title: "Interrupted Quotations",
        body: "Use commas and lowercase to continue after the interruption.",
        items: [
          { label: "\"I was going,\" she said, \"but then it rained.\"" },
          { label: "\"Stop,\" he shouted, \"before it's too late.\"" },
        ],
      },
    ],
  },
  {
    id: "question-dash-parens",
    title: "QUESTION MARK, DASH & PARENTHESES",
    subsections: [
      {
        title: "Question Mark",
        body: "Use at the end of a direct question. Not for indirect questions.",
        items: [
          { label: "What time is the meeting?" },
          { label: "I wonder what time the meeting is. (no question mark)" },
        ],
      },
      {
        title: "Em Dash",
        body: "Strong break, parenthetical info, emphasis.",
        items: [
          { label: "She offered solutions—none of which were satisfactory." },
          { label: "I was going to call you—but I forgot." },
        ],
      },
      {
        title: "En Dash",
        body: "Ranges and connected items.",
        items: [
          { label: "June 5–7" },
          { label: "The New York–London flight" },
        ],
      },
      {
        title: "Parentheses",
        body: "Enclose non-essential supplementary info.",
        items: [
          { label: "The conference (held in New York) was a success." },
          { label: "He decided to skip the meeting (he was feeling unwell)." },
        ],
      },
    ],
  },
  {
    id: "brackets",
    title: "BRACKETS",
    subsections: [
      {
        title: "In Quotations",
        body: "Insert your own words for clarity.",
        items: [
          { label: "\"The report [was] due yesterday.\"" },
          { label: "\"He [the defendant] was seen leaving.\"" },
        ],
      },
      {
        title: "Parentheses within Parentheses",
        items: [
          { label: "(recommended by the team [see page 5])" },
        ],
      },
      {
        title: "Technical/Scientific",
        items: [
          { label: "H2O [water]" },
          { label: "[CO2] denotes carbon dioxide concentration" },
        ],
      },
    ],
  },
  {
    id: "pronoun-reference",
    title: "PRONOUN REFERENCE",
    subsections: [
      {
        title: "Avoid Vague This, That, Which, It",
        body: "Pronouns should refer clearly to a specific noun. Vague reference confuses readers.",
        items: [
          { label: "Vague: She quit, which surprised everyone.", text: "Better: She quit, a decision that surprised everyone." },
          { label: "Vague: He was late. This made her angry.", text: "Better: His lateness made her angry." },
          { label: "Vague: They finished early. It was a relief.", text: "Better: Finishing early was a relief." },
        ],
      },
      {
        title: "Avoid Indefinite They, It, You",
        body: "Don't use they, it, or you when no clear antecedent exists.",
        items: [
          { label: "Vague: They say exercise is important.", text: "Better: Experts say exercise is important." },
          { label: "Vague: In the article, it says prices rose.", text: "Better: The article says prices rose." },
          { label: "Vague: You should always read the fine print.", text: "Better: Readers should always read the fine print." },
        ],
      },
      {
        title: "Use Who / Whom for Persons",
        body: "Use who or whom when referring to people — not which or that alone.",
        items: [
          { label: "Incorrect: The lawyer that argued the case won.", text: "Better: The lawyer who argued the case won." },
          { label: "Incorrect: The student which passed was awarded.", text: "Better: The student who passed was awarded." },
        ],
      },
    ],
  },
  {
    id: "point-of-view",
    title: "POINT OF VIEW",
    subsections: [
      {
        title: "Consistent Person",
        body: "Do not shift between first, second, and third person within a passage.",
        items: [
          { label: "Inconsistent: When you exercise regularly, one feels better.", text: "Consistent: When you exercise regularly, you feel better." },
          { label: "Inconsistent: I enjoy hiking because you get fresh air.", text: "Consistent: I enjoy hiking because I get fresh air." },
        ],
      },
      {
        title: "Consistent Number",
        body: "Do not shift between singular and plural without reason.",
        items: [
          { label: "Inconsistent: A student should do their best to reach their potential.", text: "Consistent: Students should do their best to reach their potential." },
          { label: "Inconsistent: A doctor must take care of themselves.", text: "Consistent: Doctors must take care of themselves." },
        ],
      },
    ],
  },
  {
    id: "coordination-subordination",
    title: "COORDINATION & SUBORDINATION",
    subsections: [
      {
        title: "Coordination",
        body: "Join two equal, related ideas using a coordinating conjunction (for, and, nor, but, or, yet, so).",
        items: [
          { label: "She studied hard, and she passed the exam." },
          { label: "He wanted to go, but it was raining." },
        ],
      },
      {
        title: "Avoid Excessive Coordination",
        body: "Too many 'and' or 'but' connections produce run-on, choppy writing.",
        items: [
          { label: "Choppy: He was tired and he sat down and he fell asleep.", text: "Better: Exhausted, he sat down and fell asleep." },
        ],
      },
      {
        title: "Subordination",
        body: "Use subordinating conjunctions (although, because, since, when, if) to show that one idea is less important.",
        items: [
          { label: "Although she was tired, she finished the report." },
          { label: "Because it rained, the game was cancelled." },
        ],
      },
      {
        title: "Avoid Faulty Subordination",
        body: "Don't subordinate the main idea — the most important thought should be in the main clause.",
        items: [
          { label: "Faulty: He was driving home when he noticed a flat tire.", text: "Better (if tire is the point): He noticed a flat tire while driving home." },
          { label: "Faulty: Although she won the award, she worked for years.", text: "Better: She worked for years before winning the award." },
        ],
      },
    ],
  },
  {
    id: "sentence-structure",
    title: "SENTENCE STRUCTURE",
    subsections: [
      {
        title: "Avoid Weak Be Verbs",
        body: "Replace forms of be (is, are, was, were) with stronger, more specific verbs where possible.",
        items: [
          { label: "Weak: The report is a summary of the findings.", text: "Better: The report summarizes the findings." },
          { label: "Weak: Her response was a reflection of her frustration.", text: "Better: Her response reflected her frustration." },
        ],
      },
      {
        title: "Avoid Expletive Constructions",
        body: "Constructions starting with 'there is/are' or 'it is' often weaken sentences. Rewrite with a direct subject.",
        items: [
          { label: "Weak: There are many students who struggle with grammar.", text: "Better: Many students struggle with grammar." },
          { label: "Weak: It is important that we finish on time.", text: "Better: We must finish on time." },
          { label: "Weak: There was a major delay caused by traffic.", text: "Better: Traffic caused a major delay." },
        ],
      },
    ],
  },
  {
    id: "jargon",
    title: "JARGON",
    subsections: [
      {
        title: "Avoid Jargon in General Writing",
        body: "Jargon is specialized vocabulary appropriate only within a field. Use plain language for general audiences.",
        items: [
          { label: "Jargon: We need to leverage our core competencies.", text: "Plain: We need to use our strengths." },
          { label: "Jargon: The patient presented with acute myocardial infarction.", text: "Plain (for non-medical): The patient had a heart attack." },
        ],
      },
      {
        title: "When Jargon is Acceptable",
        body: "Use technical terms when writing for a specialized audience who will understand them.",
        items: [
          { label: "In a medical journal: 'The patient was intubated and placed on mechanical ventilation.'" },
          { label: "In a legal brief: 'The defendant waived his right to habeas corpus.'" },
        ],
      },
      {
        title: "Common Overused Phrases to Avoid",
        bullets: [
          "at this point in time → now",
          "due to the fact that → because",
          "in the event that → if",
          "make a decision → decide",
          "is in a position to → can",
        ],
      },
    ],
  },
  {
    id: "adjective-preposition",
    title: "ADJECTIVE + PREPOSITION",
    subsections: [
      {
        title: "Common Adjective + Preposition Combinations",
        body: "These pairings are fixed — use the correct preposition with each adjective.",
        items: [
          { label: "Accustomed to: I am accustomed to waking up early." },
          { label: "Addicted to: He became addicted to caffeine." },
          { label: "Afraid of: She is afraid of heights." },
          { label: "Angry at/with: He was angry at the situation / with his colleague." },
          { label: "Aware of: Are you aware of the risks?" },
          { label: "Capable of: She is capable of leading the team." },
          { label: "Composed of: The committee is composed of five members." },
          { label: "Concerned about: She is concerned about the results." },
          { label: "Dedicated to: He is dedicated to his work." },
          { label: "Dependent on: Children are dependent on their parents." },
          { label: "Different from: This approach is different from the original plan." },
          { label: "Disappointed in/with: She was disappointed in his performance." },
          { label: "Familiar with: Are you familiar with this software?" },
          { label: "Fond of: She is fond of classical music." },
          { label: "Good at: He is good at solving problems." },
          { label: "Guilty of: He was found guilty of fraud." },
          { label: "Interested in: I am interested in learning Spanish." },
          { label: "Nervous about: She is nervous about the interview." },
          { label: "Proud of: They are proud of their achievement." },
          { label: "Responsible for: She is responsible for the project." },
          { label: "Similar to: This design is similar to the original." },
          { label: "Tired of: He is tired of repeating himself." },
        ],
      },
    ],
  },
  {
    id: "ellipses",
    title: "ELLIPSES",
    subsections: [
      {
        title: "Omitting Words in a Quotation",
        body: "Use ... to show omitted words.",
        items: [
          { label: "\"The quick brown fox…jumps over the lazy dog.\"" },
        ],
      },
      {
        title: "Trailing Off / Incomplete Thought",
        items: [
          { label: "I was thinking about going, but…" },
          { label: "She said she would call me…" },
        ],
      },
      {
        title: "Hesitation in Dialogue",
        items: [
          { label: "\"I don't know… maybe we should ask someone else.\"" },
          { label: "\"Well, I suppose… if you really want to.\"" },
        ],
      },
      {
        title: "Formatting",
        body: "Three dots with spaces before and after in the middle of a sentence.",
        items: [
          { label: "\"She was going to tell him something important… but she changed her mind.\"" },
        ],
      },
    ],
  },
];
