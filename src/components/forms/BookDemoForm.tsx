"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TextField, SelectField } from "./Field";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CheckCircleIcon, MapPinIcon, StarIcon } from "@/components/ui/icons";
import { courses } from "@/lib/data/courses";
import { centres } from "@/lib/data/centres";
import { trackBookDemo } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";

const STEPS = [
  { n: 1, label: "Choose Course" },
  { n: 2, label: "Choose Centre" },
  { n: 3, label: "Student Details" },
  { n: 4, label: "Confirmation" },
] as const;

interface BookingState {
  course: string;
  centre: string;
  studentName: string;
  studentAge: string;
  parentName: string;
  email: string;
  phone: string;
  preferredDate: string;
}

export function BookDemoForm({
  initialCourse = "",
  initialCentre = "",
}: {
  initialCourse?: string;
  initialCentre?: string;
}) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState<BookingState>({
    course: initialCourse,
    centre: initialCentre,
    studentName: "",
    studentAge: "",
    parentName: "",
    email: "",
    phone: "",
    preferredDate: "",
  });

  const selectedCourse = courses.find((c) => c.slug === data.course);
  const selectedCentre = centres.find((c) => c.id === data.centre);

  function update<K extends keyof BookingState>(key: K, value: BookingState[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function next() {
    const target = Math.min(step + 1, 4);
    setStep(target);
    trackBookDemo({
      step: target,
      course: data.course || undefined,
      centre: data.centre || undefined,
      location: "book-demo-flow",
    });
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function submit() {
    setSubmitting(true);
    trackBookDemo({
      step: 4,
      course: data.course,
      centre: data.centre,
      location: "book-demo-flow",
      label: "completed",
    });
    setTimeout(() => router.push("/thank-you?type=demo"), 500);
  }

  const canContinue =
    (step === 1 && data.course) ||
    (step === 2 && data.centre) ||
    (step === 3 &&
      data.studentName &&
      data.studentAge &&
      data.parentName &&
      data.email &&
      data.phone) ||
    step === 4;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Stepper */}
      <ol className="mb-10 flex items-center">
        {STEPS.map((s, i) => {
          const done = step > s.n;
          const active = step === s.n;
          return (
            <li key={s.n} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors",
                    done && "border-brand-600 bg-brand-600 text-white",
                    active && "border-brand-600 bg-white text-brand-600",
                    !done && !active && "border-slate-300 bg-white text-slate-400",
                  )}
                >
                  {done ? <CheckIcon className="h-5 w-5" /> : s.n}
                </span>
                <span
                  className={cn(
                    "mt-2 hidden text-xs font-medium sm:block",
                    active || done ? "text-brand-700" : "text-slate-400",
                  )}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  className={cn(
                    "mx-2 h-0.5 flex-1 rounded transition-colors",
                    step > s.n ? "bg-brand-600" : "bg-slate-200",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {/* Step 1: Choose Course */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900">
              Which course is your child interested in?
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pick a programme to get started.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {courses.map((c) => {
                const selected = data.course === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => update("course", c.slug)}
                    className={cn(
                      "flex flex-col overflow-hidden rounded-2xl border-2 text-left transition",
                      selected
                        ? "border-brand-600 ring-2 ring-brand-500/30"
                        : "border-slate-200 hover:border-brand-300",
                    )}
                  >
                    <div className="relative h-28 w-full">
                      <Image
                        src={c.image}
                        alt={c.title}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-900">{c.title}</h3>
                        {selected && (
                          <CheckCircleIcon className="h-5 w-5 text-brand-600" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{c.ageRange}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Choose Centre */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900">
              Choose your nearest centre
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              We&apos;ll host the free demo here.
            </p>
            <div className="mt-6 grid max-h-96 gap-3 overflow-y-auto pr-1">
              {centres.map((c) => {
                const selected = data.centre === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => update("centre", c.id)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition",
                      selected
                        ? "border-brand-600 ring-2 ring-brand-500/30"
                        : "border-slate-200 hover:border-brand-300",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                      <div>
                        <p className="font-semibold text-slate-900">{c.name}</p>
                        <p className="text-xs text-slate-500">
                          {c.address}, {c.city}
                        </p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-accent-600">
                      <StarIcon className="h-3.5 w-3.5" />
                      {c.rating}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Student Details */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900">Student details</h2>
            <p className="mt-1 text-sm text-slate-500">
              Tell us a little about the learner.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <TextField
                label="Student's name"
                id="studentName"
                required
                value={data.studentName}
                onChange={(e) => update("studentName", e.target.value)}
                placeholder="Aarav"
              />
              <SelectField
                label="Student's age"
                id="studentAge"
                required
                value={data.studentAge}
                onChange={(e) => update("studentAge", e.target.value)}
              >
                <option value="" disabled>
                  Select age
                </option>
                {Array.from({ length: 13 }, (_, i) => i + 4).map((age) => (
                  <option key={age} value={age}>
                    {age} years
                  </option>
                ))}
              </SelectField>
              <TextField
                label="Parent's name"
                id="parentName"
                required
                value={data.parentName}
                onChange={(e) => update("parentName", e.target.value)}
                placeholder="Priya Sharma"
              />
              <TextField
                label="Phone"
                id="phone"
                type="tel"
                required
                value={data.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+91 12345 67890"
              />
              <TextField
                label="Email"
                id="email"
                type="email"
                required
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
              />
              <TextField
                label="Preferred date"
                id="preferredDate"
                type="date"
                value={data.preferredDate}
                onChange={(e) => update("preferredDate", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900">
              Review &amp; confirm
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Please check the details before confirming your free demo.
            </p>
            <dl className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200">
              <SummaryRow label="Course" value={selectedCourse?.title ?? "—"} />
              <SummaryRow
                label="Centre"
                value={
                  selectedCentre
                    ? `${selectedCentre.name}, ${selectedCentre.city}`
                    : "—"
                }
              />
              <SummaryRow label="Student" value={`${data.studentName} (${data.studentAge} yrs)`} />
              <SummaryRow label="Parent" value={data.parentName} />
              <SummaryRow label="Phone" value={data.phone} />
              <SummaryRow label="Email" value={data.email} />
              <SummaryRow
                label="Preferred date"
                value={data.preferredDate || "Flexible"}
              />
            </dl>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="ghost"
            onClick={back}
            className={cn(step === 1 && "invisible")}
          >
            Back
          </Button>
          {step < 4 ? (
            <Button type="button" onClick={next} disabled={!canContinue} size="lg">
              Continue
            </Button>
          ) : (
            <Button
              type="button"
              onClick={submit}
              disabled={submitting}
              size="lg"
              variant="accent"
            >
              {submitting ? "Confirming…" : "Confirm Free Demo"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3.5">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-sm font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
