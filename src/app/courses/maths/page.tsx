import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetail } from "@/components/courses/CourseDetail";
import { getCourse } from "@/lib/data/courses";

const course = getCourse("maths");

export const metadata: Metadata = {
  title: "Maths Mastery",
  description:
    "LearnMate Academy's Maths Mastery programme builds number confidence for ages 4–16 through personalised, level-based worksheets and expert tutoring.",
};

export default function MathsCoursePage() {
  if (!course) notFound();
  return <CourseDetail course={course} />;
}
