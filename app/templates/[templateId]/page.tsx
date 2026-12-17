import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { TemplatePreview } from "@/components/templates/template-preview";
import { sampleCoverTemplateData } from "@/lib/cover-template-types";
import { findTemplateById } from "@/lib/templates";
import { getUniversityTemplateById } from "@/lib/university-template-registry";
import { universities } from "@/lib/universities";

export const instant = false;

export function generateStaticParams() {
  return [
    { templateId: "uh-classic" },
    { templateId: "uh-modern" },
    { templateId: "uh-professional" },
    { templateId: "uh-technical" },
    { templateId: "uh-research" },
    { templateId: "uh-group" },
    { templateId: "ewu-university" },
    { templateId: "bracu-university" },
    { templateId: "nsu-university" },
    { templateId: "aiub-university" },
    { templateId: "iub-university" },
    { templateId: "uiu-university" },
    { templateId: "du-university" },
    { templateId: "bup-university" },
    { templateId: "ju-university" },
    { templateId: "jnu-university" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ templateId: string }> }): Promise<Metadata> {
  const { templateId } = await params;
  const template = findTemplateById(templateId);
  if (!template) return {};

  return {
    title: `${template.name} Template Preview`,
    description: `Sample A4 preview of the ${template.name} academic cover template.`,
  };
}

export default async function TemplatePreviewPage({ params }: { params: Promise<{ templateId: string }> }) {
  const { templateId } = await params;
  const template = findTemplateById(templateId);
  if (!template) notFound();

  const universityTemplate = getUniversityTemplateById(templateId);
  const university = universityTemplate
    ? universities.find((item) => item.id === universityTemplate.universityId)
    : undefined;
  const previewData = university
    ? {
        ...sampleCoverTemplateData,
        universityName: university.name,
        universityAcronym: university.shortName,
      }
    : sampleCoverTemplateData;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase text-accent">Sample template preview</p>
          <h1 className="mt-2 text-3xl font-bold text-main sm:text-4xl">{template.name}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Fictional sample data is used only to demonstrate the A4 template identity. No student information is collected or saved.
          </p>

          <div className="mt-8 overflow-auto rounded-lg border border-border bg-surface p-4 sm:p-8">
            <div className="mx-auto w-fit min-w-fit">
              <TemplatePreview templateId={templateId} data={previewData} scale={1} />
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
