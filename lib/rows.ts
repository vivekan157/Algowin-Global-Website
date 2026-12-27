import type { BizRow } from "@/components/BizList";
import type { TelecomService } from "@/content/telecom";

export const telecomRow = (s: TelecomService): BizRow => ({
  key: s.key,
  href: `/telecom/${s.key}`,
  number: s.number,
  name: s.name,
  line: s.short,
  photo: {
    file: s.listPhoto?.file ?? "telecom-top",
    alt: s.listPhoto?.shows ?? s.name,
  },
  caption: `Tools: ${s.tools.join(", ")}`,
});
