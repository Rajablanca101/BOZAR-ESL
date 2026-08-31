export interface Phrase {
  phrase: string;
  definition: string;
  example: string;
  common?: boolean;
}

export interface PhrasalVerbGroup {
  verb: string;
  phrases: Phrase[];
}

export const phrasalVerbs: PhrasalVerbGroup[] = [
  {
    verb: "Blow",
    phrases: [
      {
        phrase: "Blow away",
        definition: "To impress someone greatly; to destroy completely.",
        example: "The performance blew everyone away.",
      },
      {
        phrase: "Blow off",
        definition: "To ignore or cancel something or someone.",
        example: "He blew off the meeting without telling anyone.",
      },
      {
        phrase: "Blow out",
        definition: "To extinguish a flame by blowing air on it.",
        example: "She blew out all the candles on her birthday cake.",
      },
      {
        phrase: "Blow over",
        definition: "For a problem or storm to pass and end.",
        example: "The argument blew over after a few hours.",
      },
      {
        phrase: "Blow through",
        definition: "To pass through a place quickly; to spend money fast.",
        example: "He blew through his savings in just one month.",
      },
      {
        phrase: "Blow up",
        definition: "To explode; to suddenly become very angry.",
        example: "She blew up when she heard the bad news.",
      },
    ],
  },
  {
    verb: "Break",
    phrases: [
      {
        phrase: "Break away",
        definition: "To escape from or leave a group or situation.",
        example: "The prisoner broke away from the guards.",
      },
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
        phrase: "Break into",
        definition: "To enter a place illegally; to start a new career.",
        example: "She wants to break into the fashion industry.",
      },
      {
        phrase: "Break off",
        definition: "To end a relationship or stop something suddenly.",
        example: "They broke off their engagement last week.",
      },
      {
        phrase: "Break out",
        common: true,
        definition: "To escape; for something bad to start suddenly.",
        example: "A fire broke out in the kitchen.",
      },
      {
        phrase: "Break through",
        definition: "To overcome a barrier and make progress.",
        example: "Scientists broke through with a new cancer treatment.",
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
      {
        phrase: "Build around",
        definition: "To design or organize something using a central idea.",
        example: "The course is built around real-life conversations.",
      },
      {
        phrase: "Build in",
        definition: "To include something as a fixed part of a plan or system.",
        example: "They built extra time into the schedule.",
      },
      {
        phrase: "Build into",
        definition: "To make something a permanent part of something else.",
        example: "Safety checks are built into every step of the process.",
      },
      {
        phrase: "Build on",
        definition: "To use something as a base to develop further.",
        example: "Let's build on what we learned last week.",
      },
      {
        phrase: "Build up",
        definition: "To increase gradually; to develop or strengthen over time.",
        example: "She built up her confidence by practicing every day.",
      },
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
        phrase: "Call on",
        definition: "To visit someone; to ask someone to speak or answer.",
        example: "The teacher called on Maria to answer the question.",
      },
      {
        phrase: "Call out",
        common: true,
        definition: "To say something loudly; to challenge or criticize someone.",
        example: "He called out her name from across the room.",
      },
      {
        phrase: "Call up",
        definition: "To telephone someone; to bring something to mind.",
        example: "I'll call you up when I arrive at the airport.",
      },
    ],
  },
  {
    verb: "Carry",
    phrases: [
      {
        phrase: "Carry away",
        definition: "To become so excited that you lose control.",
        example: "Don't get carried away — stick to the plan.",
      },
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
      {
        phrase: "Carry over",
        definition: "To move something to a later time or another period.",
        example: "Unused vacation days carry over to next year.",
      },
      {
        phrase: "Carry through",
        definition: "To complete something successfully despite challenges.",
        example: "She carried through her promise to help the community.",
      },
    ],
  },
  {
    verb: "Catch",
    phrases: [
      {
        phrase: "Catch on",
        definition: "To become popular; to begin to understand something.",
        example: "The new trend caught on quickly among teenagers.",
      },
      {
        phrase: "Catch on to",
        definition: "To begin to understand or realize something.",
        example: "It took him a while to catch on to the joke.",
      },
      {
        phrase: "Catch out",
        definition: "To discover someone doing something wrong or dishonest.",
        example: "The teacher caught him out copying his homework.",
      },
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
        phrase: "Come along",
        definition: "To progress; to accompany someone somewhere.",
        example: "How is your project coming along?",
      },
      {
        phrase: "Come around/round",
        definition: "To change your opinion; to visit someone.",
        example: "He didn't agree at first, but he came around eventually.",
      },
      {
        phrase: "Come by",
        definition: "To obtain something; to visit a place briefly.",
        example: "Good jobs are hard to come by in this city.",
      },
      {
        phrase: "Come down with",
        definition: "To become ill with a disease or sickness.",
        example: "She came down with a cold last weekend.",
      },
      {
        phrase: "Come out",
        common: true,
        definition: "To be released or published; to become known.",
        example: "The movie came out last Friday.",
      },
      {
        phrase: "Come through",
        definition: "To succeed; to provide help when needed.",
        example: "My friends came through for me when I needed help.",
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
      {
        phrase: "Do away with",
        definition: "To eliminate or get rid of something completely.",
        example: "The company did away with its paper filing system.",
      },
      {
        phrase: "Do in",
        definition: "To make someone very tired; to ruin or kill.",
        example: "That long hike really did me in.",
      },
      {
        phrase: "Do over",
        definition: "To do something again from the beginning.",
        example: "The teacher asked her to do the essay over.",
      },
      {
        phrase: "Do up",
        definition: "To fasten clothing; to renovate a building.",
        example: "Can you do up the buttons on my jacket?",
      },
      {
        phrase: "Do without",
        definition: "To manage without having something you need.",
        example: "We had to do without hot water for three days.",
      },
    ],
  },
  {
    verb: "Drop",
    phrases: [
      {
        phrase: "Drop back",
        definition: "To fall behind others; to return to a lower position.",
        example: "He dropped back to last place in the final lap.",
      },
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
        phrase: "Fall behind",
        definition: "To fail to keep up with others or a schedule.",
        example: "I fell behind on my rent payments last month.",
      },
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
      {
        phrase: "Fall through",
        definition: "For a plan or deal to fail and not happen.",
        example: "Our plans to travel fell through at the last minute.",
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
        phrase: "Fill in on",
        definition: "To give someone information they missed.",
        example: "Can you fill me in on what happened at the meeting?",
      },
      {
        phrase: "Fill out",
        common: true,
        definition: "To complete a form or document with information.",
        example: "You need to fill out this application form.",
      },
      {
        phrase: "Fill up",
        definition: "To make something completely full.",
        example: "She filled up the car with gas before the long drive.",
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
      {
        phrase: "Find out about",
        definition: "To learn the details or facts about a topic or event.",
        example: "How did you find out about this restaurant?",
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
        phrase: "Get around to",
        definition: "To find time to do something you have been delaying.",
        example: "I haven't gotten around to calling her yet.",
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
        phrase: "Give off",
        definition: "To produce or release a smell, light, or heat.",
        example: "The flowers give off a beautiful scent.",
      },
      {
        phrase: "Give out",
        definition: "To distribute to many people; to stop working.",
        example: "They gave out free samples at the supermarket.",
      },
      {
        phrase: "Give over",
        definition: "To stop doing something annoying; to hand over control.",
        example: "Give over — I'm trying to concentrate!",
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
        phrase: "Go off",
        definition: "To make a loud sound; for food to go bad.",
        example: "My alarm went off at six in the morning.",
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
        phrase: "Go over",
        definition: "To review or check something carefully.",
        example: "Let's go over the instructions one more time.",
      },
      {
        phrase: "Go through",
        common: true,
        definition: "To experience something difficult; to examine carefully.",
        example: "She went through a lot after losing her job.",
      },
      {
        phrase: "Go with",
        definition: "To match or suit something; to choose an option.",
        example: "That blue shirt goes well with your jacket.",
      },
    ],
  },
  {
    verb: "Keep",
    phrases: [
      {
        phrase: "Keep away from",
        definition: "To avoid contact with a person or thing.",
        example: "Keep away from the edge of the cliff.",
      },
      {
        phrase: "Keep back",
        definition: "To not share information; to stay at a distance.",
        example: "The police kept the crowd back from the scene.",
      },
      {
        phrase: "Keep down",
        definition: "To maintain at a low level; to not vomit.",
        example: "Please keep the noise down — the baby is sleeping.",
      },
      {
        phrase: "Keep on",
        definition: "To continue doing something without stopping.",
        example: "Keep on practicing and you'll improve.",
      },
      {
        phrase: "Keep out",
        definition: "To prevent someone from entering a place.",
        example: "The sign on the door said 'Keep out!'",
      },
      {
        phrase: "Keep to",
        definition: "To follow a plan or rule; to stay in one area.",
        example: "Please keep to the path when hiking.",
      },
      {
        phrase: "Keep up",
        definition: "To maintain the same pace or level as others.",
        example: "Walk slower — I can't keep up!",
      },
      {
        phrase: "Keep up with",
        definition: "To stay informed about changes or stay level with someone.",
        example: "It's hard to keep up with all the news.",
      },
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
        phrase: "Look down on",
        definition: "To think you are better than someone else.",
        example: "She never looks down on people with less money.",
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
      {
        phrase: "Look up to",
        definition: "To admire and respect someone.",
        example: "She has always looked up to her older sister.",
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
        phrase: "Pass by",
        definition: "To go past a person or place without stopping.",
        example: "I pass by the bakery every morning on my way to work.",
      },
      {
        phrase: "Pass for",
        definition: "To be accepted or mistaken as something else.",
        example: "He could easily pass for a native speaker.",
      },
      {
        phrase: "Pass on",
        definition: "To give or transmit something to another person.",
        example: "Can you pass on this message to your sister?",
      },
      {
        phrase: "Pass out",
        common: true,
        definition: "To faint and lose consciousness.",
        example: "He passed out from the heat at the outdoor concert.",
      },
      {
        phrase: "Pass up",
        definition: "To miss or decline an opportunity.",
        example: "I can't pass up a chance like this!",
      },
    ],
  },
  {
    verb: "Phase",
    phrases: [
      {
        phrase: "Phase in",
        definition: "To introduce something gradually over a period of time.",
        example: "The new rules will be phased in over six months.",
      },
      {
        phrase: "Phase out",
        definition: "To stop using something gradually over time.",
        example: "The company is phasing out plastic packaging.",
      },
    ],
  },
  {
    verb: "Pick",
    phrases: [
      {
        phrase: "Pick at",
        definition: "To eat food slowly in small amounts; to touch nervously.",
        example: "She just picked at her food and didn't eat much.",
      },
      {
        phrase: "Pick on",
        definition: "To repeatedly tease or bully a particular person.",
        example: "Stop picking on your little brother!",
      },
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
        phrase: "Put down",
        definition: "To place something down; to criticize or insult someone.",
        example: "Stop putting yourself down — you're doing great!",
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
        phrase: "Put together",
        definition: "To assemble or organize things into a whole.",
        example: "It took two hours to put the furniture together.",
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
        phrase: "Run across",
        definition: "To find or meet someone or something by chance.",
        example: "I ran across my old diary while cleaning the attic.",
      },
      {
        phrase: "Run away",
        definition: "To escape from a place or situation by running.",
        example: "The dog ran away when the fireworks started.",
      },
      {
        phrase: "Run down",
        definition: "To hit with a vehicle; to criticize; to lose power.",
        example: "The battery on my phone has run down completely.",
      },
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
      {
        phrase: "Run over",
        definition: "To hit someone with a vehicle; to quickly review something.",
        example: "Let me run over the main points before we finish.",
      },
      {
        phrase: "Run through",
        definition: "To quickly practice or review something from start to finish.",
        example: "Let's run through the presentation one more time.",
      },
      {
        phrase: "Run up",
        definition: "To accumulate a large amount of debt or bills.",
        example: "He ran up a huge credit card bill over the holidays.",
      },
    ],
  },
  {
    verb: "Set",
    phrases: [
      {
        phrase: "Set aside",
        definition: "To save something for a specific purpose later.",
        example: "Set aside some time each day to practice English.",
      },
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
        phrase: "Take after",
        definition: "To look or behave like an older family member.",
        example: "She takes after her mother — both are very kind.",
      },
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
      {
        phrase: "Tangle up",
        definition: "To become twisted or confused; to involve in a problem.",
        example: "The headphone wires got all tangled up in my bag.",
      },
      {
        phrase: "Tangle with",
        definition: "To get into a fight or argument with someone.",
        example: "I wouldn't want to tangle with him — he's very aggressive.",
      },
    ],
  },
  {
    verb: "Tip",
    phrases: [
      {
        phrase: "Tip off",
        definition: "To secretly warn or inform someone about something.",
        example: "An informant tipped off the police about the robbery.",
      },
      {
        phrase: "Tip over",
        definition: "To fall or cause something to fall to one side.",
        example: "The vase tipped over and broke on the floor.",
      },
    ],
  },
  {
    verb: "Turn",
    phrases: [
      {
        phrase: "Turn around",
        definition: "To face the opposite direction; to reverse a situation.",
        example: "The company turned things around after a difficult year.",
      },
      {
        phrase: "Turn away",
        definition: "To refuse to let someone in; to look away.",
        example: "Many people were turned away because the concert was full.",
      },
      {
        phrase: "Turn back",
        definition: "To return in the direction you came from.",
        example: "The weather was so bad we had to turn back.",
      },
      {
        phrase: "Turn down",
        common: true,
        definition: "To refuse an offer; to reduce the volume or heat.",
        example: "She turned down the job offer for a better opportunity.",
      },
      {
        phrase: "Turn in",
        definition: "To submit work; to go to bed; to hand someone to police.",
        example: "Please turn in your assignment by Friday.",
      },
      {
        phrase: "Turn into",
        definition: "To become something different; to transform.",
        example: "The argument turned into a serious fight.",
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
        phrase: "Turn over",
        definition: "To flip to the other side; to hand control to someone.",
        example: "Turn over the page when you finish reading.",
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
      {
        phrase: "Watch out",
        definition: "To be careful and pay attention to danger.",
        example: "Watch out! There's a car coming!",
      },
      {
        phrase: "Watch out for",
        definition: "To be alert to a specific danger or threat.",
        example: "Watch out for pickpockets in the crowded market.",
      },
      {
        phrase: "Watch over",
        definition: "To guard or take care of someone or something.",
        example: "The nurse watched over the patient through the night.",
      },
    ],
  },
];
