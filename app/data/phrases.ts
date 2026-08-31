export interface Phrase {
  phrase: string;
  definition: string;
  example: string;
  common?: boolean;
}

export interface PhrasalVerbGroup {
  verb: string;
  phase?: string;
  phrases: Phrase[];
}

export const phrasalVerbs: PhrasalVerbGroup[] = [
  {
    verb: "Blow",
    phrases: [
    ],
  },
  {
    verb: "Break",
    phrases: [
      {
        phrase: "Break down",
        common: true,
        definition: "To stop working; to lose emotional control.",
        example: "The car broke down on the highway.",
      },
      {
        phrase: "Break in",
        common: true,
        definition: "To enter by force; to interrupt a conversation.",
        example: "Someone broke in and stole the laptop.",
      },
      {
        phrase: "Break out",
        common: true,
        definition: "To escape; for something bad to start suddenly.",
        example: "A fire broke out in the kitchen.",
      },
      {
        phrase: "Break up",
        common: true,
        definition: "To end a romantic relationship; to split into pieces.",
        example: "They broke up after two years together.",
      },
    ],
  },
  {
    verb: "Build",
    phrases: [
    ],
  },
  {
    verb: "Call",
    phrases: [
      {
        phrase: "Call back",
        common: true,
        definition: "To return a phone call to someone.",
        example: "I missed your call — I'll call you back soon.",
      },
      {
        phrase: "Call off",
        common: true,
        definition: "To cancel a planned event or activity.",
        example: "They called off the game because of rain.",
      },
      {
        phrase: "Call out",
        common: true,
        definition: "To say something loudly; to challenge or criticize someone.",
        example: "He called out her name from across the room.",
      },
    ],
  },
  {
    verb: "Carry",
    phrases: [
      {
        phrase: "Carry on",
        common: true,
        definition: "To continue doing something despite difficulty.",
        example: "Please carry on with your work while I'm gone.",
      },
      {
        phrase: "Carry out",
        common: true,
        definition: "To complete or perform a task or plan.",
        example: "The nurses carried out the doctor's instructions.",
      },
    ],
  },
  {
    verb: "Catch",
    phrases: [
      {
        phrase: "Catch up",
        common: true,
        definition: "To reach the same level as someone ahead of you.",
        example: "I need to catch up on the lessons I missed.",
      },
      {
        phrase: "Catch up with",
        common: true,
        definition: "To reach someone; to meet and share news with a friend.",
        example: "Let's have coffee and catch up with each other.",
      },
    ],
  },
  {
    verb: "Come",
    phrases: [
      {
        phrase: "Come across",
        common: true,
        definition: "To find something by chance; to seem a certain way.",
        example: "I came across an old photo while cleaning my room.",
      },
      {
        phrase: "Come out",
        common: true,
        definition: "To be released or published; to become known.",
        example: "The movie came out last Friday.",
      },
      {
        phrase: "Come up",
        common: true,
        definition: "To arise or happen unexpectedly; to be mentioned.",
        example: "Something came up and I couldn't attend the meeting.",
      },
    ],
  },
  {
    verb: "Cut",
    phrases: [
      {
        phrase: "Cut down on",
        common: true,
        definition: "To reduce the amount of something you do or use.",
        example: "The doctor told him to cut down on sugar.",
      },
      {
        phrase: "Cut off",
        common: true,
        definition: "To stop a supply; to interrupt someone speaking.",
        example: "The electricity was cut off because they didn't pay the bill.",
      },
      {
        phrase: "Cut out",
        common: true,
        definition: "To stop doing something; to remove part of something.",
        example: "She cut out processed food from her diet.",
      },
    ],
  },
  {
    verb: "Do",
    phrases: [
    ],
  },
  {
    verb: "Drop",
    phrases: [
      {
        phrase: "Drop by/in",
        common: true,
        definition: "To visit someone informally for a short time.",
        example: "Feel free to drop by anytime you're in the neighborhood.",
      },
      {
        phrase: "Drop off",
        common: true,
        definition: "To deliver someone or something; to fall asleep.",
        example: "She dropped off the kids at school every morning.",
      },
      {
        phrase: "Drop out",
        common: true,
        definition: "To leave school or a course before finishing.",
        example: "He dropped out of college to start his own business.",
      },
    ],
  },
  {
    verb: "Fall",
    phrases: [
      {
        phrase: "Fall for",
        common: true,
        definition: "To be deceived by something; to fall in love with someone.",
        example: "I can't believe I fell for that trick.",
      },
      {
        phrase: "Fall out",
        common: true,
        definition: "To have an argument and stop being friends.",
        example: "The two brothers fell out over money.",
      },
    ],
  },
  {
    verb: "Fill",
    phrases: [
      {
        phrase: "Fill in",
        common: true,
        definition: "To complete a form; to substitute for someone.",
        example: "Please fill in your name and address on the form.",
      },
      {
        phrase: "Fill out",
        common: true,
        definition: "To complete a form or document with information.",
        example: "You need to fill out this application form.",
      },
    ],
  },
  {
    verb: "Find",
    phrases: [
      {
        phrase: "Find out",
        common: true,
        definition: "To discover or learn information about something.",
        example: "I found out that the store was closed on Sundays.",
      },
    ],
  },
  {
    verb: "Get",
    phrases: [
      {
        phrase: "Get along",
        common: true,
        definition: "To have a friendly relationship with someone.",
        example: "My roommate and I get along really well.",
      },
      {
        phrase: "Get away with",
        common: true,
        definition: "To do something wrong without being caught or punished.",
        example: "He got away with cheating on the test.",
      },
      {
        phrase: "Get by",
        common: true,
        definition: "To manage to survive with limited resources.",
        example: "We don't have much money, but we get by.",
      },
      {
        phrase: "Get over",
        common: true,
        definition: "To recover from an illness or a difficult experience.",
        example: "It took her months to get over the breakup.",
      },
      {
        phrase: "Get through",
        common: true,
        definition: "To finish something difficult; to contact someone.",
        example: "I finally got through all my emails.",
      },
    ],
  },
  {
    verb: "Give",
    phrases: [
      {
        phrase: "Give away",
        common: true,
        definition: "To give something for free; to reveal a secret.",
        example: "He accidentally gave away the surprise party.",
      },
      {
        phrase: "Give back",
        common: true,
        definition: "To return something to its owner.",
        example: "Please give back the book when you're done.",
      },
      {
        phrase: "Give in",
        common: true,
        definition: "To stop resisting and agree to something.",
        example: "She kept asking, and he finally gave in.",
      },
      {
        phrase: "Give up",
        common: true,
        definition: "To stop trying; to quit a habit or activity.",
        example: "Don't give up — you're almost there!",
      },
    ],
  },
  {
    verb: "Go",
    phrases: [
      {
        phrase: "Go ahead",
        common: true,
        definition: "To proceed with something; to say yes to a request.",
        example: "Go ahead and start without me.",
      },
      {
        phrase: "Go on",
        common: true,
        definition: "To continue; to happen; to keep talking.",
        example: "Please go on — I'm listening.",
      },
      {
        phrase: "Go out",
        common: true,
        definition: "To leave the house for entertainment; to stop burning.",
        example: "We went out for dinner on Friday night.",
      },
      {
        phrase: "Go through",
        common: true,
        definition: "To experience something difficult; to examine carefully.",
        example: "She went through a lot after losing her job.",
      },
    ],
  },
  {
    verb: "Keep",
    phrases: [
    ],
  },
  {
    verb: "Look",
    phrases: [
      {
        phrase: "Look after",
        common: true,
        definition: "To take care of someone or something.",
        example: "Can you look after my cat while I'm away?",
      },
      {
        phrase: "Look forward to",
        common: true,
        definition: "To feel excited and happy about a future event.",
        example: "I'm looking forward to my vacation next week.",
      },
      {
        phrase: "Look into",
        common: true,
        definition: "To investigate or research a problem or situation.",
        example: "The manager will look into the complaint.",
      },
      {
        phrase: "Look up",
        common: true,
        definition: "To search for information; for a situation to improve.",
        example: "Look up the word in the dictionary if you don't know it.",
      },
    ],
  },
  {
    verb: "Pass",
    phrases: [
      {
        phrase: "Pass away",
        common: true,
        definition: "To die (a polite way to say someone died).",
        example: "Her grandfather passed away peacefully last night.",
      },
      {
        phrase: "Pass out",
        common: true,
        definition: "To faint and lose consciousness.",
        example: "He passed out from the heat at the outdoor concert.",
      },
    ],
  },
  {
    verb: "Phase",
    phrases: [
    ],
  },
  {
    verb: "Pick",
    phrases: [
      {
        phrase: "Pick out",
        common: true,
        definition: "To choose or select from a group.",
        example: "She picked out a red dress for the party.",
      },
      {
        phrase: "Pick up",
        common: true,
        definition: "To lift something; to collect someone; to learn casually.",
        example: "I picked up a few words of Spanish on my trip.",
      },
    ],
  },
  {
    verb: "Put",
    phrases: [
      {
        phrase: "Put away",
        common: true,
        definition: "To return something to its proper place.",
        example: "Please put away your toys before dinner.",
      },
      {
        phrase: "Put off",
        common: true,
        definition: "To postpone something; to cause someone to dislike something.",
        example: "Don't put off your homework until the last minute.",
      },
      {
        phrase: "Put on",
        common: true,
        definition: "To wear clothing; to start a device or performance.",
        example: "Put on your coat — it's cold outside.",
      },
      {
        phrase: "Put up with",
        common: true,
        definition: "To tolerate something unpleasant without complaining.",
        example: "I don't know how she puts up with all that noise.",
      },
    ],
  },
  {
    verb: "Run",
    phrases: [
      {
        phrase: "Run into",
        common: true,
        definition: "To meet someone unexpectedly; to crash into something.",
        example: "I ran into an old friend at the supermarket.",
      },
      {
        phrase: "Run out of",
        common: true,
        definition: "To use all of something so none is left.",
        example: "We ran out of milk, so I went to the store.",
      },
    ],
  },
  {
    verb: "Set",
    phrases: [
      {
        phrase: "Set off",
        common: true,
        definition: "To start a journey; to cause something to begin.",
        example: "We set off early to avoid the traffic.",
      },
      {
        phrase: "Set up",
        common: true,
        definition: "To arrange or prepare something; to establish a business.",
        example: "He set up his own company at the age of 30.",
      },
    ],
  },
  {
    verb: "Show",
    phrases: [
      {
        phrase: "Show off",
        common: true,
        definition: "To display skills or possessions to impress others.",
        example: "He was showing off his new car to the neighbors.",
      },
      {
        phrase: "Show up",
        common: true,
        definition: "To arrive at a place; to become visible.",
        example: "She showed up an hour late to the party.",
      },
    ],
  },
  {
    verb: "Take",
    phrases: [
      {
        phrase: "Take off",
        common: true,
        definition: "For a plane to leave the ground; to remove clothing.",
        example: "The plane took off right on schedule.",
      },
      {
        phrase: "Take on",
        common: true,
        definition: "To accept new work or responsibility; to hire someone.",
        example: "She took on too many projects at once.",
      },
      {
        phrase: "Take up",
        common: true,
        definition: "To start a new hobby; to occupy time or space.",
        example: "He took up photography after he retired.",
      },
    ],
  },
  {
    verb: "Tangle",
    phrases: [
    ],
  },
  {
    verb: "Tip",
    phrases: [
    ],
  },
  {
    verb: "Turn",
    phrases: [
      {
        phrase: "Turn down",
        common: true,
        definition: "To refuse an offer; to reduce the volume or heat.",
        example: "She turned down the job offer for a better opportunity.",
      },
      {
        phrase: "Turn off",
        common: true,
        definition: "To stop a device; to cause someone to lose interest.",
        example: "Turn off the lights when you leave the room.",
      },
      {
        phrase: "Turn on",
        common: true,
        definition: "To start a device; to suddenly attack someone.",
        example: "Turn on the TV — the news is starting.",
      },
      {
        phrase: "Turn out",
        common: true,
        definition: "To result in a certain way; for people to come to an event.",
        example: "The party turned out to be a great success.",
      },
      {
        phrase: "Turn up",
        common: true,
        definition: "To arrive unexpectedly; to increase volume or heat.",
        example: "He turned up at the door without calling first.",
      },
    ],
  },
  {
    verb: "Watch",
    phrases: [
    ],
  },
  {
    verb: "Phase",
    phrases: [
      {
        phrase: "Phase in",
        common: true,
        definition: "To introduce something gradually over a period of time.",
        example: "The new regulations will be phased in over the next two years.",
      },
      {
        phrase: "Phase out",
        common: true,
        definition: "To gradually stop using or doing something.",
        example: "The company decided to phase out its older product line.",
      },
      {
        phrase: "Phase through",
        definition: "To pass through a stage or period step by step.",
        example: "She phased through the different levels of the training program.",
      },
    ],
  },
];
