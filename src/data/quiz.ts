export type QuizTopicId = "software" | "ai" | "hardware";

export interface QuizQuestion {
  topic: QuizTopicId;
  question: string;
  /** Optional code shown under the question */
  code?: string;
  answer: string;
  /** The wrong options. Order does not matter, options are shuffled. */
  wrong: [string, string, string];
  explanation: string;
}

export const quizTopics: Array<{ id: QuizTopicId; name: string }> = [
  { id: "software", name: "Software" },
  { id: "ai", name: "Artificial Intelligence" },
  { id: "hardware", name: "Hardware" },
];

export const quizQuestions: QuizQuestion[] = [
  // ---------- Software ----------
  {
    topic: "software",
    question: "A sorted list holds 1,000 items. Roughly how many checks does binary search need at most?",
    answer: "10",
    wrong: ["100", "500", "1,000"],
    explanation:
      "Each check halves what is left. Halving 1,000 about ten times leaves a single item, because 2 to the power of 10 is 1,024.",
  },
  {
    topic: "software",
    question: "What does git revert do to a commit?",
    answer: "Adds a new commit that undoes it",
    wrong: [
      "Deletes it from the history",
      "Moves it to another branch",
      "Edits its commit message",
    ],
    explanation:
      "The original commit stays in the history and a new one applies the opposite change. That makes it safe on branches other people use.",
  },
  {
    topic: "software",
    question: "What does this Python code print?",
    code: "parts = ['cpu', 'ram', 'ssd']\nprint(parts[-1])",
    answer: "ssd",
    wrong: ["cpu", "ram", "An IndexError"],
    explanation: "Negative indexes count from the end of the list, so -1 is always the last item.",
  },
  {
    topic: "software",
    question: "The undo button reverses your most recent action first. Which data structure works the same way?",
    answer: "Stack",
    wrong: ["Queue", "Hash table", "Binary tree"],
    explanation:
      "A stack is last in, first out. A queue does the opposite and serves the oldest item first.",
  },
  {
    topic: "software",
    question: "In Flutter, which widget do you extend when the widget itself has to hold data that changes?",
    answer: "StatefulWidget",
    wrong: ["StatelessWidget", "Container", "MaterialApp"],
    explanation:
      "A StatefulWidget is paired with a State object. Calling setState there tells Flutter to rebuild with the new values.",
  },
  {
    topic: "software",
    question: "Why should an application store passwords hashed instead of encrypted?",
    answer: "A hash has no key that turns it back into the password",
    wrong: [
      "Hashes take longer to transfer than passwords",
      "Encrypted text cannot be saved in a database",
      "Hashing lets staff read a forgotten password",
    ],
    explanation:
      "Anything encrypted can be decrypted by whoever gets the key. With a slow, salted hash, an attacker is left guessing passwords one at a time.",
  },
  {
    topic: "software",
    question: "What does the second call return?",
    code: "def add(item, items=[]):\n    items.append(item)\n    return items\n\nadd('a')\nadd('b')",
    answer: "['a', 'b']",
    wrong: ["['b']", "['a']", "A TypeError"],
    explanation:
      "Python creates a default value once, when the function is defined. Both calls share the same list. Using None as the default avoids it.",
  },
  {
    topic: "software",
    question: "In Python, what is the result of 0.1 + 0.2 == 0.3?",
    answer: "False",
    wrong: ["True", "0.3", "A SyntaxError"],
    explanation:
      "Those decimals have no exact binary form, so the sum lands a hair above 0.3. Compare with math.isclose, or use Decimal for money.",
  },

  // ---------- Artificial intelligence ----------
  {
    topic: "ai",
    question: "A model scores 99% on its training data and 60% on new data. What is the most likely problem?",
    answer: "Overfitting",
    wrong: ["Underfitting", "A learning rate of zero", "Too much training data"],
    explanation:
      "It has memorised its examples, including their noise, instead of learning the pattern behind them. More data or a simpler model usually helps.",
  },
  {
    topic: "ai",
    question: "Why is a test set kept away from training?",
    answer: "To measure how the model does on data it has never seen",
    wrong: [
      "To make training finish in less time",
      "To give the model extra examples at the end",
      "To store the answers the model got wrong",
    ],
    explanation:
      "If the model has already seen the questions, a high score proves very little. Held-out data is the closest thing to a real-world trial.",
  },
  {
    topic: "ai",
    question: "What does supervised learning need that unsupervised learning does not?",
    answer: "Examples labelled with the right answer",
    wrong: ["A graphics card", "A person watching it train", "A neural network"],
    explanation:
      "The supervision is in the labels. Unsupervised methods look for structure in data that has none.",
  },
  {
    topic: "ai",
    question: "1 patient in 100 is ill. A model calls everyone healthy and is 99% accurate. Which measure exposes it?",
    answer: "Recall on the ill patients",
    wrong: ["Overall accuracy", "Training time", "Number of parameters"],
    explanation:
      "Recall asks how many of the ill patients were found. Here the answer is none, which accuracy hides completely.",
  },
  {
    topic: "ai",
    question: "What is a token to a language model?",
    answer: "A piece of text, often a word or part of one",
    wrong: [
      "A password that unlocks the model",
      "A complete sentence with its meaning",
      "One layer of the neural network",
    ],
    explanation:
      "Text is split into tokens before the model reads it. Common words are often one token, while rare words break into several.",
  },
  {
    topic: "ai",
    question: "A shop wants to discover natural groups among its customers, with no groups defined in advance. What fits?",
    answer: "Clustering",
    wrong: ["Classification", "Regression", "Translation"],
    explanation:
      "Clustering finds the groups itself. Classification needs the groups to be named and labelled first.",
  },
  {
    topic: "ai",
    question: "What tends to happen when the learning rate is far too high?",
    answer: "Training overshoots and the error may never settle",
    wrong: [
      "Training is slow but always reaches the best result",
      "The model uses less memory and gets smaller",
      "The training data is overwritten",
    ],
    explanation:
      "Each update jumps past the low point it was aiming for. Too low has the opposite cost: progress becomes painfully slow.",
  },
  {
    topic: "ai",
    question: "A chatbot invents a book that does not exist and describes it with confidence. What is this called?",
    answer: "Hallucination",
    wrong: ["Compilation", "Backpropagation", "Tokenization"],
    explanation:
      "Language models produce likely text, and likely is not the same as true. Facts that matter should be checked at the source.",
  },

  // ---------- Hardware ----------
  {
    topic: "hardware",
    question: "The power goes out. Which of these loses what it was holding?",
    answer: "RAM",
    wrong: ["SSD", "Hard drive", "USB flash drive"],
    explanation:
      "RAM needs constant power to keep its contents. The other three are built to remember without it.",
  },
  {
    topic: "hardware",
    question: "What is thermal paste for?",
    answer: "Filling tiny gaps so heat passes from chip to cooler",
    wrong: [
      "Gluing the cooler permanently to the chip",
      "Stopping electricity from reaching the cooler",
      "Cooling the chip without needing a fan",
    ],
    explanation:
      "Two metal surfaces that look flat still trap air, and air carries heat badly. A thin layer is enough.",
  },
  {
    topic: "hardware",
    question: "You add memory to a PC. Now the fans spin but the screen stays black. What do you try first?",
    answer: "Switch off, unplug and reseat the memory",
    wrong: [
      "Replace the power supply",
      "Reinstall the operating system",
      "Buy a new monitor",
    ],
    explanation:
      "Start with the last thing that changed. A module that is not fully clicked in is a very common cause, and checking it is free.",
  },
  {
    topic: "hardware",
    question: "Why do technicians wear an anti-static wrist strap?",
    answer: "Static from the body can damage components",
    wrong: [
      "It protects them from mains voltage",
      "It keeps screws from being lost",
      "It keeps their hands from getting warm",
    ],
    explanation:
      "A discharge too small to feel can still harm a chip. The strap does not protect you from mains power, so unplug the machine as well.",
  },
  {
    topic: "hardware",
    question: "On most desktop PCs, why fit two matching memory sticks instead of one of the same total size?",
    answer: "They run in dual channel, which raises bandwidth",
    wrong: [
      "The PC then has twice the storage space",
      "The second stick is a backup of the first",
      "One stick cannot start the computer",
    ],
    explanation:
      "The processor can reach both sticks at once if they are in the correct slots. The motherboard manual shows which pair to use.",
  },
  {
    topic: "hardware",
    question: "A hard drive starts making a repeated clicking noise. What comes first?",
    answer: "Back up the data straight away",
    wrong: [
      "Defragment the drive",
      "Open the drive and clean it",
      "Fill it with files to test it",
    ],
    explanation:
      "Clicking often means the heads are failing, and the drive may not have long. Heavy work or opening the case can destroy what is left.",
  },
  {
    topic: "hardware",
    question: "Before buying a processor, what must match for it to physically fit the motherboard?",
    answer: "The socket",
    wrong: ["The colour", "The amount of storage", "The case size"],
    explanation:
      "The socket decides whether it fits. Check the board's supported processor list too, because a matching socket can still need a firmware update.",
  },
  {
    topic: "hardware",
    question: "What does an 80 Plus rating tell you about a power supply?",
    answer: "How efficiently it turns wall power into usable power",
    wrong: [
      "How many years it will last",
      "How many watts it can deliver",
      "How quiet its fan is",
    ],
    explanation:
      "Higher ratings waste less energy as heat. Wattage is a separate number, and you need to check both.",
  },
];
