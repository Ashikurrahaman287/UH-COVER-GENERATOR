import type { Metadata } from "next";
import { Suspense } from "react";
import { CoverEditor } from "./cover-editor";

export const metadata: Metadata = {
  title: "Create Your Cover Page",
  description: "Enter academic information for a UH Cover Studio cover page.",
};

export default function CreatePage() {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-4rem)] bg-background" aria-busy="true" />}>
      <CoverEditor />
    </Suspense>
  );
}
