import type { Metadata } from "next";
import { UniversityDirectory } from "./university-directory";

export const metadata: Metadata = {
  title: "Choose Your University",
  description:
    "Search and select an institution or choose a universal cover-page option in UH Cover Studio.",
  openGraph: {
    title: "Choose Your University | UH Cover Studio",
    description:
      "Select a university or a universal academic cover-page option.",
    type: "website",
  },
};

export default function UniversitiesPage() {
  return <UniversityDirectory />;
}
