import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: services.bim.name,
  description: services.bim.lead,
};

export default function Page() {
  return <ServicePage k="bim" />;
}
