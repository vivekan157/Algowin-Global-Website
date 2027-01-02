import type { Metadata } from "next";
import Link from "next/link";
import TextPage from "@/components/TextPage";

export const metadata: Metadata = { title: "Terms and conditions" };

// TODO: a draft. The client must approve it before launch and say which country's or state's law applies.
const parts = [
  {
    heading: "Using this website",
    text: "You may read this website and share links to it. Do not try to break it, overload it or reach parts that are not public.",
  },
  {
    heading: "Our content",
    text: "The text, pictures, drawings and logo on this website belong to Algowin or are used with permission. Please ask us before you copy or reuse them.",
  },
  {
    heading: "Information on this website",
    text: "This website describes our services in general. Figures in the animations are examples, not results for a client. Do not use them for design, construction or safety decisions.",
  },
  {
    heading: "Our services",
    text: "Nothing on this website is an offer or a contract. Each project has its own written agreement, and that agreement applies to the work.",
  },
  {
    heading: "Forms",
    text: (
      <>
        Please send only correct details, and only files you have the right to
        share. Our{" "}
        <Link href="/privacy">
          privacy policy
        </Link>{" "}
        says what we do with them.
      </>
    ),
  },
  {
    heading: "Other names and websites",
    text: "Product names of other companies belong to their owners. We are not responsible for the content of other websites we link to.",
  },
  {
    heading: "Changes",
    text: "We may update this website and these terms. The date at the top shows the latest version.",
  },
];

export default function TermsPage() {
  return (
    <TextPage
      heading="Terms and conditions"
      lead="The rules for using this website, in plain words. Last updated on January 2, 2027."
      parts={parts}
    />
  );
}
