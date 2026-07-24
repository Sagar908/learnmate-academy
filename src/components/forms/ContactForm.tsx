"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField, SelectField, TextareaField } from "./Field";
import { Button } from "@/components/ui/Button";
import { trackContactForm } from "@/lib/tracking/events";

const subjects = [
  "General enquiry",
  "Course information",
  "Fees & pricing",
  "Book a demo",
  "Feedback",
];

export function ContactForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = String(data.get("subject") ?? "");
    setSubmitting(true);

    trackContactForm({ subject, location: "contact-page" });

    // Placeholder: in a real app you'd POST to an API route here.
    setTimeout(() => router.push("/thank-you?type=contact"), 400);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" id="name" name="name" required placeholder="Jane Doe" />
        <TextField
          label="Email"
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Phone"
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="+91 12345 67890"
        />
        <SelectField label="Subject" id="subject" name="subject" required defaultValue="">
          <option value="" disabled>
            Select a subject
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </div>
      <TextareaField
        label="Message"
        id="message"
        name="message"
        required
        placeholder="How can we help?"
      />
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          We typically reply within one business day.
        </p>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
