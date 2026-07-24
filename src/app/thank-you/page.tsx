import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PhoneLink } from "@/components/common/PhoneLink";
import { CheckCircleIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for reaching out to LearnMate Academy. We'll be in touch shortly.",
  robots: { index: false },
};

const messages: Record<string, { title: string; text: string }> = {
  demo: {
    title: "Your free demo is booked!",
    text: "We've received your booking. Our centre team will call you shortly to confirm the date and time. Get ready to see the LearnMate difference!",
  },
  contact: {
    title: "Message received — thank you!",
    text: "Thanks for getting in touch. A member of our team will reply within one business day.",
  },
  franchise: {
    title: "Franchise enquiry received!",
    text: "Thank you for your interest in partnering with LearnMate Academy. Our franchise team will send your information pack within 48 hours.",
  },
  default: {
    title: "Thank you!",
    text: "We've received your request and will be in touch very soon.",
  },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const message = messages[type ?? "default"] ?? messages.default;

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl text-center animate-fade-up">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircleIcon className="h-11 w-11" />
        </span>
        <h1 className="mt-8 text-3xl font-bold text-slate-900 sm:text-4xl">
          {message.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{message.text}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/courses" variant="outline" size="lg">
            Explore courses
          </Button>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Need to speak to us sooner?{" "}
          <PhoneLink
            location="thank-you"
            label="Call now"
            showIcon={false}
            className="font-semibold text-brand-600 hover:text-brand-700"
          />
        </p>
      </div>
    </Container>
  );
}
