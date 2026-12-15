// Homepage FAQ: the objections people have before hiring an outsourced studio.
// Rendered by components/marketing/home-faq.tsx AND emitted as FAQPage JSON-LD
// on the homepage, so every answer is plain text (no markup) and must stay true.
//
// Business facts confirmed by the owner on 2026-12-15:
// - Based in Pakistan (UTC+5); live overlap with Europe and US mornings, async otherwise.
// - Client owns the code and IP of each milestone once that milestone is paid.
// - A milestone that doesn't match what was agreed is fixed at no extra cost before payment.
// - Daily written update in Slack or Discord, one 30-minute call a week.
// - 14 days of free fixes after delivery for bugs in our own work (bonus on
//   every problem offer, confirmed 2026-12-15; the $20,000 tier includes 30).
// Not promised (don't add without asking): stopping mid-project with a refund.

import { HOURLY_RATE } from "@/content/services";

export type FaqItem = { question: string; answer: string };

export const homeFaq: FaqItem[] = [
  {
    question: "How long will it take?",
    answer:
      "Your fix plan states a timeline next to the fixed quote, so you know both before you decide. For reference, Going Nowhere Fast went from open bugs to live on both stores in 2 weeks. New games start with a 4-week prototype, and a soft launch build takes 8 weeks.",
  },
  {
    question: "Can you take over a game someone else started?",
    answer:
      "Yes. Taking over unfinished Unity projects is our main work. We read the code first, and the fix plan tells you plainly what is worth keeping and what needs rebuilding.",
  },
  {
    question: "Who owns the code and the game?",
    answer:
      "You do. Everything we build for a milestone, source code and assets included, is yours as soon as that milestone is paid. The game stays on your own Google Play and App Store accounts.",
  },
  {
    question: "Will you sign an NDA?",
    answer:
      "Yes. Ask for one in the review form and we sign it before you share any code or builds.",
  },
  {
    question: "How will we stay in touch?",
    answer:
      "You get a short written update every day in your Slack or Discord, and one 30-minute call a week. At each milestone you also get a build to test yourself.",
  },
  {
    question: "You're in Pakistan. What about time zones?",
    answer:
      "We work from Pakistan (UTC+5). That gives a few hours of live overlap with Europe and with US mornings, which is when we schedule calls. The daily written update covers the rest, so you never wait on a call to know where things stand.",
  },
  {
    question: "What if a milestone isn't right?",
    answer:
      "We fix it at no extra cost before you pay for it. Every milestone is agreed in writing before work starts, so what counts as done is clear to both sides from day one.",
  },
  {
    question: "How much will it cost?",
    answer: `Ongoing work is $${HOURLY_RATE} an hour, and fixed-scope work has a fixed price agreed before we start. For a stuck game, the free review gives you the exact number in writing within 24 hours.`,
  },
];
