import type { Metadata } from "next";
import { TemplateGallery } from "./template-gallery";

export const metadata: Metadata = {
  title: "Explore Academic Cover Templates",
  description:
    "Browse planned Universal and university-specific academic cover templates for UH Cover Studio.",
  openGraph: {
    title: "Explore Academic Cover Templates | UH Cover Studio",
    description:
      "Browse the planned academic cover template collection.",
    type: "website",
  },
};

export default function TemplatesPage() {
  return <TemplateGallery />;
}
