/** Course catalogue (dummy data). */

export interface CourseModule {
  title: string;
  description: string;
}

export interface Course {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  ageRange: string;
  levels: string;
  priceFrom: string;
  image: string;
  color: string;
  highlights: string[];
  modules: CourseModule[];
}

export const courses: Course[] = [
  {
    slug: "maths",
    title: "Maths Mastery",
    subtitle: "Build number confidence, one level at a time",
    summary:
      "A structured, level-based Maths programme that takes students from counting and mental arithmetic all the way to advanced algebra and problem solving.",
    ageRange: "Ages 4–16",
    levels: "12 progressive levels",
    priceFrom: "₹2,499 / month",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
    color: "from-indigo-500 to-blue-600",
    highlights: [
      "Personalised worksheets calibrated to each child's level",
      "Weekly one-to-one tutor feedback",
      "Mental maths and speed-accuracy drills",
      "Exam-board aligned (CBSE, ICSE & IGCSE)",
    ],
    modules: [
      {
        title: "Foundations of Number",
        description:
          "Counting, place value, addition and subtraction with confidence.",
      },
      {
        title: "Multiplication & Division",
        description: "Times tables, long multiplication and division mastery.",
      },
      {
        title: "Fractions, Decimals & Percentages",
        description: "The building blocks that unlock secondary-school maths.",
      },
      {
        title: "Algebra & Problem Solving",
        description: "Equations, sequences and real-world word problems.",
      },
    ],
  },
  {
    slug: "english",
    title: "English Excellence",
    subtitle: "Read fluently, write beautifully, speak boldly",
    summary:
      "A complete English programme covering phonics, reading comprehension, creative writing and confident communication for every stage of school.",
    ageRange: "Ages 4–16",
    levels: "10 progressive levels",
    priceFrom: "₹2,299 / month",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
    color: "from-rose-500 to-orange-500",
    highlights: [
      "Phonics-first approach for early readers",
      "Guided reading with graded, age-appropriate books",
      "Creative & analytical writing workshops",
      "Public speaking and comprehension practice",
    ],
    modules: [
      {
        title: "Phonics & Early Reading",
        description: "Letter sounds, blending and first words.",
      },
      {
        title: "Reading Comprehension",
        description: "Understanding, inference and vocabulary building.",
      },
      {
        title: "Grammar & Punctuation",
        description: "Sentence structure, tenses and accurate writing.",
      },
      {
        title: "Creative & Essay Writing",
        description: "Storytelling, structure and persuasive writing.",
      },
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
