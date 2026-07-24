import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetail } from "@/components/courses/CourseDetail";
import { getCourse } from "@/lib/data/courses";

const course = getCourse("english");

export const metadata: Metadata = {
  title: "English Excellence",
  description:
    "LearnMate Academy's English Excellence programme develops reading, writing and communication skills for ages 4–16 through a structured, phonics-first curriculum.",
};

export default function EnglishCoursePage() {
  if (!course) notFound();
  return <CourseDetail course={course} />;
}
