import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";

export const metadata: Metadata = { title: "Privacy policy" };

// TODO: a draft written from what the site does today (lib/mail.ts, lib/validate.ts). The client must approve it before
// launch, above all "How long we keep it" and "Who sees it". Change it when analytics, cookies or a new form are added.
const parts = [
  {
    heading: "What we collect",
    text: "Only what you type into our two forms. Book a demo asks for your name and email, and if you wish your company, the service and a message. The job application asks for your name, email and resume, and if you wish your phone number and a note.",
  },
  {
    heading: "Why we need it",
    text: "To answer your request or to consider your application, and for nothing else.",
  },
  {
    heading: "Who sees it",
    text: "The form is sent to our team by email, through an email delivery service. This website keeps no copy of it. We do not sell your details.",
  },
  {
    heading: "How long we keep it",
    text: "As long as we need it to answer you or to consider your application. You can ask us to delete it sooner.",
  },
  {
    heading: "Cookies and tracking",
    text: "We set no cookies and use no advertising or visitor tracking. If you choose a colour version of the site, that choice is saved in your own browser only.",
  },
  {
    heading: "Social media",
    text: "Our social media links open other websites. Their own privacy policies apply there.",
  },
  {
    heading: "Your choices",
    text: (
      <>
        To see, correct or delete what you sent us, write to us through the{" "}
        <Link href="/demo">Book a demo</Link> form.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <TextPage
      heading="Privacy policy"
      lead="What this website does with your details, in plain words. Last updated on January 2, 2027."
      parts={parts}
    />
  );
}
