"use client";

import { useMemo, useState } from "react";
import {
  Check,
  FileText,
  Filter,
  Search,
  Users,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TemplatePreview } from "@/components/templates/template-preview";
import { sampleCoverTemplateData } from "@/lib/cover-template-types";
import { universities } from "@/lib/universities";
import {
  academicCategories,
  canSelectTemplate,
  createTemplateSelectionHandoff,
  getTemplates,
  searchTemplates,
  type AcademicCategory,
  type TemplateScope,
  type TemplateStatus,
} from "@/lib/templates";

export function TemplateGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<AcademicCategory | "All">("All");
  const [scope, setScope] = useState<TemplateScope | "All">("All");
  const [status, setStatus] = useState<TemplateStatus | "All">("All");
  const [universityId, setUniversityId] = useState<string | "All">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const allTemplates = getTemplates();

  const results = useMemo(() => {
    let filtered = searchTemplates(query);

    if (category !== "All") {
      filtered = filtered.filter((template) => template.categories.includes(category));
    }
    if (scope !== "All") {
      filtered = filtered.filter((template) => template.scope === scope);
    }
    if (status !== "All") {
      filtered = filtered.filter((template) => template.status === status);
    }
    if (universityId !== "All") {
      filtered = filtered.filter((template) =>
        template.universityId === universityId ||
        template.supportedUniversityIds?.includes(universityId),
      );
    }

    return filtered;
  }, [query, category, scope, status, universityId]);

  function selectTemplate(templateId: string) {
    const template = allTemplates.find((item) => item.id === templateId);
    if (!canSelectTemplate(template)) {
      setStatusMessage("This template is not available for selection yet.");
      setSelectedId(null);
      return;
    }

    const universityId = window.sessionStorage.getItem("uh-university-selection") ?? undefined;
    const handoff = createTemplateSelectionHandoff(template.id, universityId);
    if (!handoff) {
      setStatusMessage("This template is not available for selection yet.");
      setSelectedId(null);
      return;
    }

    window.sessionStorage.setItem("uh-template-selection", handoff.templateId);
    setSelectedId(handoff.templateId);
    setStatusMessage(`${template.name} is selected for the next workflow.`);
  }

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setScope("All");
    setStatus("All");
    setUniversityId("All");
  }

  const filtersActive = query !== "" || category !== "All" || scope !== "All" || status !== "All" || universityId !== "All";

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase text-accent">Template collection</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-main sm:text-4xl">
              Explore Academic Cover Templates
            </h1>
            <p className="mt-4 text-base leading-7 text-muted">
              Browse the Universal and university-specific template collection.
              Universal cover themes and university-specific templates are available for sample preview.
            </p>
          </div>

          <section aria-label="Template filters" className="mt-8 rounded-lg border border-border bg-surface p-4 sm:p-6">
            <div className="grid gap-4 lg:grid-cols-[minmax(220px,1fr)_repeat(4,minmax(140px,0.38fr))]">
              <div>
                <label htmlFor="template-search" className="text-sm font-semibold text-main">Search templates</label>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    id="template-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search name or description"
                    autoComplete="off"
                    className="h-11 w-full rounded-md border border-border bg-white pl-11 pr-4 text-sm text-main outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="category-filter" className="text-sm font-semibold text-main">Academic category</label>
                <select
                  id="category-filter"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as AcademicCategory | "All")}
                  className="mt-2 h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-main outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="All">All categories</option>
                  {academicCategories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="scope-filter" className="text-sm font-semibold text-main">Template scope</label>
                <select
                  id="scope-filter"
                  value={scope}
                  onChange={(event) => setScope(event.target.value as TemplateScope | "All")}
                  className="mt-2 h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-main outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="All">All scopes</option>
                  <option value="universal">Universal</option>
                  <option value="university-specific">University-specific</option>
                </select>
              </div>

              <div>
                <label htmlFor="university-filter" className="text-sm font-semibold text-main">University</label>
                <select
                  id="university-filter"
                  value={universityId}
                  onChange={(event) => setUniversityId(event.target.value)}
                  className="mt-2 h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-main outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="All">All universities</option>
                  {universities.filter((university) => university.kind === "university").map((university) => (
                    <option key={university.id} value={university.id}>{university.shortName ? `${university.shortName} · ` : ""}{university.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="status-filter" className="text-sm font-semibold text-main">Availability</label>
                <select
                  id="status-filter"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as TemplateStatus | "All")}
                  className="mt-2 h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-main outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="All">All statuses</option>
                  <option value="available">Available</option>
                  <option value="coming-soon">Coming soon</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <p className="flex items-center gap-2 text-sm text-muted" role="status">
                <Filter className="size-4 text-primary" aria-hidden="true" />
                {results.length} {results.length === 1 ? "template" : "templates"}
              </p>
              {filtersActive ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold text-primary hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="size-4" aria-hidden="true" /> Clear filters
                </button>
              ) : null}
            </div>
          </section>

          {results.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((template) => {
                const selectable = canSelectTemplate(template);
                const selected = selectedId === template.id;

                return (
                  <article
                    key={template.id}
                    className={`overflow-hidden rounded-lg border bg-surface ${selected ? "border-primary ring-2 ring-primary/20" : "border-border"}`}
                  >
                    <div className="border-b border-border bg-background p-5">
                      <div className="mx-auto flex min-h-56 items-center justify-center overflow-hidden rounded-sm border border-border bg-[#e9eef4] p-3">
                        <TemplatePreview templateId={template.id} data={sampleCoverTemplateData} scale={0.28} />
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase text-accent">{template.style}</p>
                          <h2 className="mt-1 text-lg font-semibold text-main">{template.name}</h2>
                        </div>
                        <span className="shrink-0 rounded-full border border-border bg-background px-2 py-1 text-[11px] font-semibold text-muted">
                          {template.status === "coming-soon" ? "Coming soon" : template.status === "available" ? "Available" : "Disabled"}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-muted">{template.description}</p>

                      {template.universityId ? (
                        <p className="mt-3 rounded-md bg-background px-3 py-2 text-xs text-muted">
                          <span className="font-semibold text-main">
                            {universities.find((university) => university.id === template.universityId)?.name ?? "University"}
                          </span>
                          <span className="block mt-1">
                            {template.designOrigin === "verified-guideline" ? "Based on documented official guidance" : "UH-designed university-oriented template — not an official university template"}
                          </span>
                        </p>
                      ) : null}

                      <dl className="mt-4 space-y-3 border-t border-border pt-4 text-xs">
                        <div className="flex items-start gap-2">
                          <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <div>
                            <dt className="font-semibold text-main">Supported categories</dt>
                            <dd className="mt-1 leading-5 text-muted">{template.categories.join(", ")}</dd>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          <div>
                            <dt className="font-semibold text-main">Group submissions</dt>
                            <dd className="text-muted">{template.supportsGroupSubmission ? "Supported" : "Individual only"}</dd>
                          </div>
                        </div>
                        <div className="text-muted">
                          <dt className="font-semibold text-main">Scope</dt>
                          <dd className="mt-1 capitalize">{template.scope === "universal" ? "Universal" : "University-specific"}</dd>
                        </div>
                      </dl>

                      <Link
                        href={`/templates/${template.id}`}
                        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-border px-4 text-sm font-semibold text-primary hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        Inspect A4 preview
                      </Link>

                      {selected ? (
                        <div className="mt-3 space-y-2">
                          <p className="flex min-h-11 items-center gap-2 rounded-md bg-[#edf5fc] px-3 text-sm font-semibold text-primary" role="status">
                            <Check className="size-4" aria-hidden="true" /> Selected
                          </p>
                          <Link href="/create" className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white">Continue to editor</Link>
                        </div>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          className="mt-3 w-full"
                          disabled={!selectable}
                          onClick={() => selectTemplate(template.id)}
                          aria-label={selectable ? `Select ${template.name}` : `${template.name} is coming soon and cannot be selected`}
                        >
                          {template.status === "coming-soon" ? "Coming soon" : template.status === "available" ? "Select template" : "Unavailable"}
                        </Button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-lg border border-dashed border-border bg-surface px-5 py-12 text-center" role="status">
              <Search className="mx-auto size-6 text-muted" aria-hidden="true" />
              <h2 className="mt-3 text-base font-semibold text-main">No templates found</h2>
              <p className="mt-1 text-sm text-muted">Try another search or clear the current filters.</p>
              {filtersActive ? (
                <Button type="button" variant="outline" className="mt-5" onClick={clearFilters}>Clear filters</Button>
              ) : null}
            </div>
          )}

          <p className="mt-5 min-h-6 text-sm font-medium text-primary" role="status" aria-live="polite">
            {statusMessage}
          </p>
        </div>
      </Container>
    </main>
  );
}
