/** Parent & student testimonials (dummy data). */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Parent of Aarav, Age 9",
    avatar: "https://i.pravatar.cc/160?img=47",
    rating: 5,
    quote:
      "Aarav went from dreading maths homework to asking for extra worksheets. The level-based approach at LearnMate made all the difference.",
  },
  {
    id: "t2",
    name: "Rahul Verma",
    role: "Parent of Ananya, Age 12",
    avatar: "https://i.pravatar.cc/160?img=12",
    rating: 5,
    quote:
      "The English programme transformed my daughter's writing. Her school teacher noticed the improvement within a single term.",
  },
  {
    id: "t3",
    name: "Meera Iyer",
    role: "Parent of twins, Age 7",
    avatar: "https://i.pravatar.cc/160?img=32",
    rating: 5,
    quote:
      "Both my children attend the Indiranagar centre. The tutors are patient, structured and genuinely care about progress.",
  },
  {
    id: "t4",
    name: "Karan Malhotra",
    role: "Parent of Vivaan, Age 14",
    avatar: "https://i.pravatar.cc/160?img=68",
    rating: 4,
    quote:
      "The free demo class sold us instantly. Vivaan's confidence for his board exams has grown tremendously.",
  },
];
