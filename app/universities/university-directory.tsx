"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Check,
  Globe2,
  Search,
  University as UniversityIcon,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  searchUniversities,
  getUniversityListingStatus,
  type University,
  universities,
} from "@/lib/universities";

export function UniversityDirectory() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | "public" | "private" | "international">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [otherName, setOtherName] = useState("");
  const [otherError, setOtherError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const results = useMemo(() => {
    const searched = searchUniversities(query);
    const universityResults = searched.filter((university) => university.kind === "university");
    if (category === "all") return universityResults;
    return universityResults.filter((university) => university.category === category);
  }, [query, category]);
  const priorityIds = ["ewu", "bracu", "nsu", "aiub", "iub", "uiu", "du", "bup", "ju", "jnu"];

  function selectUniversity(university: University) {
    setSelectedId(university.id);
    setStatusMessage("");
    if (university.kind !== "other") {
      setOtherError("");
    }
  }

  function continueSelection() {
    if (!selectedId) {
      setStatusMessage("Choose a university or an option to continue.");
      return;
    }

    const selected = universities.find((university) => university.id === selectedId);
    if (!selected) {
      setStatusMessage("Choose a valid university option.");
      return;
    }

    if (selected.kind === "other") {
      const trimmedName = otherName.trim();
      if (!trimmedName) {
        setOtherError("Enter your university name.");
        setStatusMessage("");
        return;
      }
      if (trimmedName.length > 200) {
        setOtherError("University name must be 200 characters or fewer.");
        setStatusMessage("");
        return;
      }

      window.sessionStorage.setItem("uh-university-selection", "other");
      window.sessionStorage.setItem("uh-other-university", trimmedName);
      setOtherError("");
      setStatusMessage(`Selection saved for this workflow: ${trimmedName}.`);
      router.push("/templates");
      return;
    }

    window.sessionStorage.setItem("uh-university-selection", selected.id);
    window.sessionStorage.removeItem("uh-other-university");
    setStatusMessage(`Selection saved for this workflow: ${selected.name}.`);
    router.push("/templates");
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase text-accent">University selection</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-main sm:text-4xl">
              Choose your university
            </h1>
            <p className="mt-4 text-base leading-7 text-muted">
              Search the initial directory or use the Universal or Other University option.
              University-specific template status is shown clearly and no official approval is implied.
            </p>
          </div>

          <div className="mt-8 rounded-lg border border-border bg-surface p-4 sm:p-6">
            <label htmlFor="university-search" className="text-sm font-semibold text-main">
              Search universities
            </label>
            <div className="relative mt-2">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="university-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name or abbreviation"
                autoComplete="off"
                className="h-12 w-full rounded-md border border-border bg-white pl-11 pr-4 text-base text-main outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2" aria-label="University category filters">
              {([
                ["all", "All Universities"],
                ["public", "Public Universities"],
                ["private", "Private Universities"],
                ["international", "International Universities"],
              ] as const).map(([value, label]) => (
                <button key={value} type="button" onClick={() => setCategory(value)} aria-pressed={category === value} className={`min-h-10 rounded-md border px-3 text-sm font-semibold ${category === value ? "border-primary bg-primary text-white" : "border-border bg-white text-primary"}`}>{label}</button>
              ))}
            </div>

            {category === "all" && !query.trim() ? (
              <div className="mt-6 rounded-lg border border-border bg-background p-4">
                <p className="text-sm font-semibold text-main">Priority Universities</p>
                <p className="mt-1 text-xs text-muted">Priority display only; no official endorsement is implied.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {priorityIds.map((id) => {
                    const university = universities.find((item) => item.id === id);
                    return university ? <button key={id} type="button" onClick={() => { setQuery(university.name); setCategory("all"); }} className="rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-primary">{university.shortName ?? university.name}</button> : null;
                  })}
                </div>
              </div>
            ) : null}

            {selectedId ? (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary" role="status">
                <Check className="size-4" aria-hidden="true" />
                {universities.find((university) => university.id === selectedId)?.name}
                {selectedId === "other" && otherName.trim() ? ` — ${otherName.trim()}` : " selected"}
              </p>
            ) : null}

            {results.length > 0 ? (
              <fieldset className="mt-6">
                <legend className="text-sm font-semibold text-main">Available directory options</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((university) => {
                    const selected = selectedId === university.id;
                    const Icon = university.kind === "university"
                      ? Building2
                      : university.kind === "universal"
                        ? Globe2
                        : UniversityIcon;

                    return (
                      <label
                        key={university.id}
                        className={`relative flex min-h-32 cursor-pointer flex-col rounded-lg border p-4 transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${selected ? "border-primary bg-[#edf5fc]" : "border-border bg-white hover:border-secondary"}`}
                      >
                        <input
                          type="radio"
                          name="university"
                          value={university.id}
                          checked={selected}
                          onChange={() => selectUniversity(university)}
                          className="absolute right-4 top-4 size-4 accent-primary"
                        />
                        <span className="grid size-10 place-items-center rounded-md bg-background text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 pr-7 text-sm font-semibold text-main">{university.name}</span>
                        {university.kind === "university" ? (
                          <span className="mt-1 text-xs text-muted">
                            {university.shortName ? `${university.shortName} · ` : ""}{university.category === "public" ? "Public university" : university.category === "private" ? "Private university" : university.category === "international" ? "International university" : "University"}
                          </span>
                        ) : (
                          <span className="mt-1 text-xs text-muted">
                            {university.kind === "universal" ? "General academic cover option" : "Enter a custom institution name"}
                          </span>
                        )}
                        <span className="mt-3 inline-flex self-start rounded-full border border-border bg-surface px-2 py-1 text-[11px] font-semibold text-muted">
                          {university.templateStatus === "coming-soon"
                            ? "Specialized template coming soon"
                            : "Template available"}
                        </span>
                        {university.kind === "university" ? (
                          <span className="mt-2 text-[11px] font-semibold text-muted">
                            UGC listing status: {getUniversityListingStatus(university)} — not individually verified
                          </span>
                        ) : null}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : (
              <div className="mt-6 rounded-lg border border-dashed border-border bg-background px-5 py-10 text-center" role="status">
                <Search className="mx-auto size-6 text-muted" aria-hidden="true" />
                <h2 className="mt-3 text-base font-semibold text-main">No universities found</h2>
                <p className="mt-1 text-sm text-muted">
                  Try a university name or abbreviation, or choose Other University.
                </p>
              </div>
            )}

            {searchUniversities(query).some((university) => university.kind === "universal" || university.kind === "other") ? (
              <fieldset className="mt-6">
                <legend className="text-sm font-semibold text-main">General options</legend>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {universities.filter((university) => university.kind === "universal" || university.kind === "other").map((option) => {
                    const selected = selectedId === option.id;
                    const Icon = option.kind === "universal" ? Globe2 : UniversityIcon;
                    return (
                      <label
                        key={option.id}
                        className={`relative flex min-h-28 cursor-pointer flex-col rounded-lg border p-4 transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${selected ? "border-primary bg-[#edf5fc]" : "border-border bg-white hover:border-secondary"}`}
                      >
                        <input
                          type="radio"
                          name="university"
                          value={option.id}
                          checked={selected}
                          onChange={() => selectUniversity(option)}
                          className="absolute right-4 top-4 size-4 accent-primary"
                        />
                        <span className="grid size-10 place-items-center rounded-md bg-background text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 pr-7 text-sm font-semibold text-main">{option.name}</span>
                        <span className="mt-1 text-xs text-muted">
                          {option.kind === "universal" ? "Use UH-designed Universal templates" : "Enter an institution name not listed above"}
                        </span>
                        <span className="mt-3 inline-flex self-start rounded-full border border-border bg-surface px-2 py-1 text-[11px] font-semibold text-muted">
                          Universal templates available
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : null}

            {selectedId === "other" ? (
              <div className="mt-6 max-w-xl">
                <label htmlFor="other-university" className="text-sm font-semibold text-main">
                  University name
                </label>
                <input
                  id="other-university"
                  type="text"
                  value={otherName}
                  maxLength={200}
                  onChange={(event) => {
                    setOtherName(event.target.value);
                    if (otherError) setOtherError("");
                    setStatusMessage("");
                  }}
                  aria-describedby={otherError ? "other-university-error" : undefined}
                  aria-invalid={otherError ? "true" : undefined}
                  className="mt-2 h-12 w-full rounded-md border border-border bg-white px-4 text-base text-main outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Enter your institution"
                />
                {otherError ? (
                  <p id="other-university-error" className="mt-2 text-sm font-medium text-error" role="alert">
                    {otherError}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="min-h-6 text-sm font-medium text-primary" role="status" aria-live="polite">
                {statusMessage}
              </p>
              <Button type="button" onClick={continueSelection} className="w-full sm:w-auto">
                Continue
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
