/** Frequently asked questions (dummy data). */

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What ages do you teach?",
    answer:
      "We welcome learners from ages 4 to 16. Every student starts with a free assessment so we can place them at exactly the right level.",
  },
  {
    question: "How does the free demo class work?",
    answer:
      "Book a free demo online or over the phone. Your child attends a 45-minute session at your chosen centre where our tutors assess their level and design a personalised learning plan.",
  },
  {
    question: "Are the classes online or in-centre?",
    answer:
      "We primarily run in-centre sessions across 180+ locations, with optional online support and take-home worksheets to reinforce learning between visits.",
  },
  {
    question: "How much do the programmes cost?",
    answer:
      "Maths Mastery starts from ₹2,499/month and English Excellence from ₹2,299/month. Pricing varies slightly by centre. There are no long-term lock-in contracts.",
  },
  {
    question: "How is progress measured?",
    answer:
      "Each student advances through structured levels. Parents receive a monthly progress report and can meet tutors during regular parent-tutor reviews.",
  },
  {
    question: "Can I switch or pause my subscription?",
    answer:
      "Yes. You can pause during holidays or switch programmes at any time by speaking to your centre manager.",
  },
];
