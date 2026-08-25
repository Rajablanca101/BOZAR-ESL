export interface TrueFalseItem {
  correct: string;
  wrong: string;
  note?: string;
}

export const trueFalseItems: TrueFalseItem[] = [
  {
    correct: "I am 41.",
    wrong: "I have 41.",
    note: "Use 'be' (am/is/are) for age, not 'have'.",
  },
  {
    correct: "She arrived at the station.",
    wrong: "She arrived in the station.",
    note: "Use 'arrive at' for specific places. Use 'arrive in' for cities and countries.",
  },
  {
    correct: "He came into the room.",
    wrong: "He came in the room.",
    note: "Use 'into' to show movement entering a place.",
  },
  {
    correct: "He deals in books.",
    wrong: "He deals with books.",
    note: "'Deals in' means to buy and sell. 'Deals with' means to have to do with something.",
  },
  {
    correct: "He thought he could do it.",
    wrong: "He thought he can do it.",
    note: "After past tense verbs like 'thought', use 'could' (past of 'can'), not 'can'.",
  },
  {
    correct: "He tore his coat on a nail.",
    wrong: "He tore up his coat on a nail.",
    note: "'Tore on a nail' describes how something was torn. 'Tear up' means to destroy by tearing into pieces.",
  },
  {
    correct: "I have a shower every morning.",
    wrong: "I take a shower every morning.",
    note: "In British English, use 'have a shower'. 'Take a shower' is American English.",
  },
  {
    correct: "It was nice meeting you.",
    wrong: "It was nice to meet you.",
    note: "After verbs and expressions referring to a past experience, use the -ing form.",
  },
  {
    correct: "She came first, then second.",
    wrong: "She came one, then two.",
    note: "Use ordinal numbers (first, second, third) for order or rank, not cardinal numbers (one, two, three).",
  },
  {
    correct: "People like music.",
    wrong: "People likes music.",
    note: "'People' is a plural noun and takes a plural verb.",
  },
  {
    correct: "The government persecuted the minority group.",
    wrong: "The government prosecuted the minority group.",
    note: "'Persecute' means to treat someone cruelly or unfairly, often because of their beliefs or identity.",
  },
  {
    correct: "The lawyer will prosecute the suspect.",
    wrong: "The lawyer will persecute the suspect.",
    note: "'Prosecute' means to bring legal action against someone in a court of law.",
  },
  {
    correct: "The library is quiet — no one is talking.",
    wrong: "The library is quit.",
    note: "'Quiet' means calm with little or no noise or activity.",
  },
  {
    correct: "She decided to quit her job.",
    wrong: "She decided to quiet her job.",
    note: "'Quit' means to leave a job or stop doing something.",
  },
  {
    correct: "The results were quite impressive.",
    wrong: "The results were quiet impressive.",
    note: "'Quite' is an adverb meaning fairly, considerably, or very.",
  },
  {
    correct: "They substituted paper money for gold.",
    wrong: "They substituted paper money with gold.",
    note: "The correct structure is 'substitute A for B', meaning A replaces B.",
  },
  {
    correct: "The two teams collaborated on the project.",
    wrong: "The two teams cooperated on the project.",
    note: "'Collaborate' means to work together jointly, often on a creative or intellectual task.",
  },
  {
    correct: "He cooperated with the police investigation.",
    wrong: "He collaborated with the police investigation.",
    note: "'Cooperate' means to help or work alongside someone, often by following their lead.",
  },
  {
    correct: "From now on, I will study every day.",
    wrong: "From now and on, I will study every day.",
    note: "The correct fixed expression is 'from now on', not 'from now and on'.",
  },
  {
    correct: "He behaved in a friendly way.",
    wrong: "He behaved friendly.",
    note: "'Friendly' is an adjective, not an adverb. Use 'in a friendly way' or 'in a friendly manner'.",
  },
  {
    correct: "He fell and broke his leg.",
    wrong: "He fell down and broke his leg.",
    note: "Use 'fell' on its own. 'Fall down' is redundant — falling already implies downward movement.",
  },
  {
    correct: "He gave an apple to each of the children.",
    wrong: "He gave an apple to every of the children.",
    note: "'Each of' is followed by a noun. 'Every' cannot be followed by 'of' directly.",
  },
  {
    correct: "He gave me some good advice.",
    wrong: "He gave me some good advices.",
    note: "'Advice' is an uncountable noun and has no plural form.",
  },
  {
    correct: "He is very rich.",
    wrong: "He is so rich.",
    note: "Use 'very' to intensify an adjective on its own. 'So' is used with a result clause: 'so rich that...'",
  },
  {
    correct: "He picked up a stone.",
    wrong: "He picked a stone.",
    note: "Use 'pick up' (phrasal verb) to mean lifting something from the ground.",
  },
  {
    correct: "He was born in 1992.",
    wrong: "He is born in 1992.",
    note: "'Born' refers to a completed past event, so use the past tense 'was born'.",
  },
  {
    correct: "I asked him whether he was going.",
    wrong: "I asked him whether he is going.",
    note: "In reported speech after a past verb, use the past tense in the subordinate clause. 'If' can also replace 'whether'.",
  },
  {
    correct: "I give up football.",
    wrong: "I left playing football.",
    note: "Use 'give up' to mean stop doing something. 'Left playing' is not natural English.",
  },
  {
    correct: "I have to take more exercise.",
    wrong: "I have to make more exercise.",
    note: "The correct collocation is 'take exercise', not 'make exercise'.",
  },
  {
    correct: "I told him not to come.",
    wrong: "I told him to not come.",
    note: "In infinitive structures, 'not' comes before 'to', not after it.",
  },
  {
    correct: "I will write to her tomorrow.",
    wrong: "I will write her tomorrow.",
    note: "The verb 'write' requires the preposition 'to' before an indirect object.",
  },
  {
    correct: "I've put on three kilos.",
    wrong: "I've put three kilos.",
    note: "The phrasal verb is 'put on', meaning to gain weight.",
  },
  {
    correct: "It's dirty — throw it away.",
    wrong: "It's dirty — throw it.",
    note: "Use 'throw away' (phrasal verb) to mean discard something. 'Throw it' alone is incomplete.",
  },
  {
    correct: "The ship sank in the ocean.",
    wrong: "The ship drowned in the ocean.",
    note: "Objects and vessels 'sink'. 'Drown' is used for people or animals that die from being underwater.",
  },
  {
    correct: "What do we call this in English?",
    wrong: "How do we call this in English?",
    note: "Use 'what do we call' to ask for the name of something. 'How do we call' is a common ESL mistake.",
  },
  {
    correct: "What's the price of this watch?",
    wrong: "What's the cost of this watch?",
    note: "'Price' refers to the amount asked for something in a shop. 'Cost' usually refers to the expense of something more broadly.",
  },
  {
    correct: "Why were you late?",
    wrong: "Why you were late?",
    note: "In questions, the auxiliary verb (were) comes before the subject (you).",
  },
  {
    correct: "She danced to the music.",
    wrong: "She danced with the music.",
    note: "Use 'dance to' music, not 'dance with' music.",
  },
  {
    correct: "He arrived the day before yesterday.",
    wrong: "He arrived before yesterday.",
    note: "The correct expression for two days ago is 'the day before yesterday'.",
  },
  {
    correct: "Let go of the string.",
    wrong: "Leave the string.",
    note: "'Let go of' means to release your grip on something. 'Leave' does not carry this meaning.",
  },
  {
    correct: "I was born on the twenty-first.",
    wrong: "I was born the twenty-first.",
    note: "Use 'on' before dates.",
  },
  {
    correct: "I'll come back within an hour.",
    wrong: "I'll come back in an hour.",
    note: "'Within an hour' means before the hour is up. 'In an hour' means after exactly one hour has passed.",
  },
  {
    correct: "I'm going to lie down.",
    wrong: "I'm going to lay down.",
    note: "'Lie down' means to recline (intransitive). 'Lay' requires an object: 'lay the book down'.",
  },
  {
    correct: "Most people enjoy music.",
    wrong: "Most of the people enjoy music.",
    note: "Use 'most people' for a general statement. 'Most of the people' refers to a specific group already mentioned.",
  },
  {
    correct: "My bicycle is worth 200 euros.",
    wrong: "My bicycle worths 200 euros.",
    note: "'Worth' is an adjective, not a verb. Use 'is worth', never 'worths'.",
  },
  {
    correct: "The leg of the table.",
    wrong: "The table's leg.",
    note: "Use 'of' to show possession for things that are not alive. The apostrophe-s form is for people and animals.",
  },
  {
    correct: "Children grow up.",
    wrong: "Plants grow up.",
    note: "People 'grow up' (mature). Plants, hair, and beards simply 'grow'.",
  },
  {
    correct: "The meeting will precede the vote.",
    wrong: "The meeting will proceed the vote.",
    note: "'Precede' means to come before something. 'Proceed' means to continue or move forward.",
  },
  {
    correct: "Involve me and I learn.",
    wrong: "Tell me and I learn.",
    note: "Tell me — I forget. Teach me — I remember. Involve me — I learn.",
  },
  {
    correct: "We have a test tomorrow — it's only 20 minutes.",
    wrong: "We have an exam tomorrow — it's only 20 minutes.",
    note: "A 'test' is short. An 'exam' is long and more formal.",
  },
  {
    correct: "The poor are often overlooked.",
    wrong: "The poors are often overlooked.",
    note: "'The poor' is a plural noun phrase. Adjectives used as nouns (the poor, the rich, the elderly) do not take an -s.",
  },
  {
    correct: "This is Mourad calling for John — is John in?",
    wrong: "This is Mourad calling for John — is John here?",
    note: "On the phone, use 'Is [name] in?' to ask if someone is available.",
  },
  {
    correct: "Yes, it was he who called.",
    wrong: "Yes, it was him who called.",
    note: "After the verb 'be', use the subject pronoun (he, she, I), not the object pronoun (him, her, me).",
  },
];
