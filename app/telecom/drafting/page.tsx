import type { Metadata } from "next";
import TelecomServicePage from "@/components/TelecomServicePage";
import { telecomService } from "@/content/telecom";

const service = telecomService("drafting");

export const metadata: Metadata = {
  title: service.name,
  description: service.lead,
};

export default function Page() {
  return <TelecomServicePage service={service} />;
}
