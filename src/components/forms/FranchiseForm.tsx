"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField, SelectField, TextareaField } from "./Field";
import { Button } from "@/components/ui/Button";
import { trackFranchise } from "@/lib/tracking/events";

const investmentRanges = [
  "₹10–20 Lakhs",
  "₹20–35 Lakhs",
  "₹35–50 Lakhs",
  "₹50 Lakhs+",
];

export function FranchiseForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmitting(true);

    trackFranchise({
      city: String(data.get("city") ?? ""),
      investmentRange: String(data.get("investment") ?? ""),
      location: "franchise-page",
    });

    setTimeout(() => router.push("/thank-you?type=franchise"), 400);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" id="fr-name" name="name" required placeholder="Jane Doe" />
        <TextField
          label="Email"
          id="fr-email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Phone"
          id="fr-phone"
          name="phone"
          type="tel"
          required
          placeholder="+91 12345 67890"
        />
        <TextField
          label="Preferred city"
          id="fr-city"
          name="city"
          required
          placeholder="Bengaluru"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Investment capacity"
          id="fr-investment"
          name="investment"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Select a range
          </option>
          {investmentRanges.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="Do you own commercial space?"
          id="fr-space"
          name="space"
          defaultValue="No"
        >
          <option>Yes</option>
          <option>No</option>
          <option>Looking for one</option>
        </SelectField>
      </div>
      <TextareaField
        label="Tell us about yourself"
        id="fr-about"
        name="about"
        placeholder="Your background, why you're interested in a LearnMate franchise…"
      />
      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? "Submitting…" : "Become a Franchise Partner"}
      </Button>
    </form>
  );
}
