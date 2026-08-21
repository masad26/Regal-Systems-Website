export const COURSE_PRICE = "PKR 30,000";
export const COURSE_PRICE_NUMBER = "30000";
export const COURSE_PRICE_CURRENCY = "PKR";
export const LOCATION = "Main Faridia Park Road, House no 24, Tariq Bin Ziad Colony, Sahiwal";
export const TOTAL_SEATS = 20;
export const SEATS_PER_BATCH = 5;

export type CourseBatch = {
  id: string;
  day: "Saturday" | "Sunday";
  startTime: string;
  endTime: string;
  seatsTotal: number;
};

export const courseBatches: CourseBatch[] = [
  { id: "sat-1", day: "Saturday", startTime: "12:00 PM", endTime: "2:00 PM", seatsTotal: SEATS_PER_BATCH },
  { id: "sat-2", day: "Saturday", startTime: "2:00 PM", endTime: "4:00 PM", seatsTotal: SEATS_PER_BATCH },
  { id: "sun-1", day: "Sunday", startTime: "12:00 PM", endTime: "2:00 PM", seatsTotal: SEATS_PER_BATCH },
  { id: "sun-2", day: "Sunday", startTime: "2:00 PM", endTime: "4:00 PM", seatsTotal: SEATS_PER_BATCH },
];

export type CurriculumWeek = {
  week: number;
  title: string;
  topics: string[];
};

export const curriculum: CurriculumWeek[] = [
  {
    week: 1,
    title: "AI Fundamentals",
    topics: [
      "What AI actually is, and where it fits into real work",
      "Large language models explained in plain terms",
      "Prompting fundamentals: getting reliable, useful output",
    ],
  },
  {
    week: 2,
    title: "Setting Up Claude & Claude Code",
    topics: [
      "Setting up Claude and Claude Code on your own laptop",
      "Navigating a real codebase with Claude Code",
      "Your first hands-on automation task",
    ],
  },
  {
    week: 3,
    title: "Building Skills & Automating Work",
    topics: [
      "Creating custom Claude Code skills",
      "Automating repetitive work end to end",
      "Hands-on project: automate a real task from your own work",
    ],
  },
  {
    week: 4,
    title: "Building & Deploying a Sellable Website",
    topics: [
      "Planning and building a real website with Claude Code",
      "Deploying it live on the internet",
      "Positioning and pricing it as something you can sell",
    ],
  },
];

export const courseFaqs = [
  {
    question: "Do I need any coding experience to join?",
    answer:
      "No. The course starts from the basics of AI and builds up through hands-on practice, not lectures, so you learn by doing regardless of your starting point.",
  },
  {
    question: "What do I need to bring?",
    answer:
      "Just a laptop. That's the only requirement. Claude, Claude Code, and any accounts you need are set up together during the course.",
  },
  {
    question: "How do I pick a batch?",
    answer:
      "Choose whichever of the four weekend slots works best for you when you apply: Saturday or Sunday, 12pm to 2pm or 2pm to 4pm. Each batch is capped at 5 students.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "We'll follow up to confirm your seat in your preferred batch and share payment and location details. Seats are limited to 20 total across all four batches, so early applications are prioritized.",
  },
  {
    question: "Where are the sessions held?",
    answer: `In person at ${LOCATION}.`,
  },
];
