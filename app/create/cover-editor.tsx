"use client";

import { useEffect, useRef, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import Link from "next/link";
import { CheckCircle2, Download, FileImage, LoaderCircle, Plus, Printer, Trash2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FormError, FormLabel, Input, Textarea } from "@/components/ui/form";
import { academicCategories, coverTemplates } from "@/lib/templates";
import { TemplatePreview } from "@/components/templates/template-preview";
import { toLivePreviewData } from "@/lib/live-preview-data";
import { createExportFilename } from "@/lib/export-config";
import { downloadCoverPdf, downloadCoverPng, printCover } from "@/lib/export-cover";
import { STUDENT_PRIVACY_NOTICE, STUDENT_PRIVACY_POLICY_VERSION } from "@/lib/privacy";
import { validateLogoFile } from "@/lib/logo-upload";
import {
  coverInformationSchema,
  getSelectionDisplay,
  isTemplateCompatible,
  normalizeCoverInformation,
  type CoverInformation,
  type CoverInformationInput,
} from "@/lib/cover-information";

let memberCounter = 1;

function makeMemberId() {
  memberCounter += 1;
  return `member-${memberCounter}`;
}

export function CoverEditor() {
  const [universityId, setUniversityId] = useState<string | null>(null);
  const [otherUniversityName, setOtherUniversityName] = useState("");
  const [currentTemplateId, setCurrentTemplateId] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const nextUniversityId = sessionStorage.getItem("uh-university-selection");
      const nextTemplateId = sessionStorage.getItem("uh-template-selection");
      setUniversityId(nextUniversityId);
      setOtherUniversityName(sessionStorage.getItem("uh-other-university") ?? "");
      setCurrentTemplateId(nextTemplateId ?? "");
      setMounted(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const [completed, setCompleted] = useState<CoverInformation | null>(null);
  const [groupSubmissionEnabled, setGroupSubmissionEnabled] = useState(false);
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [exportBusy, setExportBusy] = useState<"pdf" | "png" | "print" | null>(null);
  const [exportMessage, setExportMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [submissionConsent, setSubmissionConsent] = useState(false);
  const [exportConsentOpen, setExportConsentOpen] = useState(false);
  const [pendingExportKind, setPendingExportKind] = useState<"pdf" | "png" | null>(null);
  const [exportConsentChecked, setExportConsentChecked] = useState(false);
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [logoMessage, setLogoMessage] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const submissionIdempotencyKey = useRef<string | null>(null);


  const selection = getSelectionDisplay(universityId, currentTemplateId);
  const displayUniversityName = universityId === "other"
    ? (otherUniversityName?.trim() || "Other University")
    : selection.universityName;
  const selectionCompatible = isTemplateCompatible(selection.template, universityId);
  const compatibleTemplates = coverTemplates.filter((template) =>
    template.status === "available" && (
      template.scope === "universal" ||
      (universityId && template.supportedUniversityIds?.includes(universityId))
    ),
  );

  const form = useForm<CoverInformationInput>({
    mode: "onBlur",
    defaultValues: {
      universityId: universityId ?? "",
      universityName: displayUniversityName,
      universityAcronym: universityId === "other" ? "Other" : selection.universityAcronym,
      templateId: currentTemplateId,
      department: "",
      category: "Assignment",
      coverTitle: "",
      courseTitle: "",
      courseCode: "",
      semester: "",
      section: "",
      studentName: "",
      studentId: "",
      instructorName: "",
      instructorDesignation: "",
      submissionDate: "",
      additionalInformation: "",
      groupSubmission: false,
      groupMembers: [{ memberId: "member-1", name: "", studentId: "", representative: true }],
    },
  });

  useEffect(() => {
    form.reset({
      universityId: universityId ?? "",
      universityName: displayUniversityName,
      universityAcronym: universityId === "other" ? "Other" : selection.universityAcronym,
      templateId: currentTemplateId,
      department: form.getValues("department"),
      category: form.getValues("category"),
      coverTitle: form.getValues("coverTitle"),
      courseTitle: form.getValues("courseTitle"),
      courseCode: form.getValues("courseCode"),
      semester: form.getValues("semester"),
      section: form.getValues("section"),
      studentName: form.getValues("studentName"),
      studentId: form.getValues("studentId"),
      instructorName: form.getValues("instructorName"),
      instructorDesignation: form.getValues("instructorDesignation"),
      submissionDate: form.getValues("submissionDate"),
      additionalInformation: form.getValues("additionalInformation"),
      groupSubmission: form.getValues("groupSubmission"),
      groupMembers: form.getValues("groupMembers"),
    });
  }, [universityId, currentTemplateId, displayUniversityName, selection.universityAcronym, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "groupMembers",
  });

  const watchedValues = useWatch({ control: form.control });
  const watchedJson = JSON.stringify(watchedValues);
  useEffect(() => {
    submissionIdempotencyKey.current = null;
  }, [watchedJson]);
  const previewData = {
    ...toLivePreviewData(
      watchedValues as CoverInformationInput,
      displayUniversityName,
      universityId === "other" ? "Other" : selection.universityAcronym ?? "",
    ),
    universityLogoUrl: uploadedLogoUrl ?? undefined,
  };


  function setRepresentative(index: number) {
    const members = form.getValues("groupMembers");
    form.setValue("groupMembers", members.map((member, memberIndex) => ({
      ...member,
      representative: memberIndex === index,
    })), { shouldDirty: true, shouldValidate: true });
  }

  function onSubmit(values: CoverInformationInput) {
    const parsed = coverInformationSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (messages?.[0]) {
          form.setError(field as keyof CoverInformationInput, {
            type: "manual",
            message: messages[0],
          });
        }
      }
      return;
    }

    setCompleted(normalizeCoverInformation(parsed.data));
  }

  function submitCurrentValues() {
    onSubmit(form.getValues());
  }

  function switchTemplate(nextTemplateId: string) {
    setCurrentTemplateId(nextTemplateId);
    sessionStorage.setItem("uh-template-selection", nextTemplateId);
    form.setValue("templateId", nextTemplateId, { shouldDirty: true });
  }

  async function handleLogoUpload(file: File | undefined) {
    setLogoMessage(null);
    if (!file) return;
    const validationMessage = validateLogoFile(file);
    if (validationMessage) {
      setLogoMessage(validationMessage);
      return;
    }

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(new Error("Logo could not be read."));
      reader.readAsDataURL(file);
    }).catch(() => "");

    if (!dataUrl) {
      setLogoMessage("Logo could not be read. Choose another file.");
      return;
    }

    const validImage = await new Promise<boolean>((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image.naturalWidth > 0 && image.naturalHeight > 0);
      image.onerror = () => resolve(false);
      image.src = dataUrl;
    });
    if (!validImage) {
      setLogoMessage("The selected file is not a valid readable image.");
      return;
    }
    setUploadedLogoUrl(dataUrl);
  }

  async function runExport(kind: "pdf" | "png" | "print", consentOverride = false) {
    if (exportBusy) return;

    const values = form.getValues();
    const parsed = coverInformationSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (messages?.[0]) {
          form.setError(field as keyof CoverInformationInput, { type: "manual", message: messages[0] });
        }
      }
      setExportMessage({ type: "error", text: "Correct the highlighted required fields before exporting." });
      return;
    }

    if (!previewRef.current || !selection.template) {
      setExportMessage({ type: "error", text: "A valid template preview is unavailable. Choose a compatible template and try again." });
      return;
    }

    if ((kind === "pdf" || kind === "png") && !submissionConsent && !consentOverride) {
      setPendingExportKind(kind);
      setExportConsentChecked(false);
      setExportConsentOpen(true);
      return;
    }

    setExportBusy(kind);
    setExportMessage(null);
    const filenameUniversity = universityId === "universal" ? "Universal" : selection.universityAcronym;

    try {
      if (kind === "pdf" || kind === "png") {
        submissionIdempotencyKey.current ??= crypto.randomUUID();
        const response = await fetch("/api/submissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...parsed.data, consent: true, privacyPolicyVersion: STUDENT_PRIVACY_POLICY_VERSION, idempotencyKey: submissionIdempotencyKey.current }),
        });
        const result = await response.json() as { success: boolean; message?: string; data?: { submissionId?: string } };
        if (!response.ok || !result.success || !result.data?.submissionId) {
          throw new Error(result.message || "Academic information could not be submitted. Export was not completed.");
        }
      }
      if (kind === "pdf") {
        await downloadCoverPdf(previewRef.current, createExportFilename(filenameUniversity, parsed.data.category, "pdf"));
        setExportMessage({ type: "success", text: "PDF download requested." });
      } else if (kind === "png") {
        await downloadCoverPng(previewRef.current, createExportFilename(filenameUniversity, parsed.data.category, "png"));
        setExportMessage({ type: "success", text: "PNG download requested." });
      } else {
        printCover();
        setExportMessage({ type: "success", text: "Print dialog initiated." });
      }
    } catch (error) {
      setExportMessage({ type: "error", text: error instanceof Error ? error.message : "Export failed. Please try again." });
    } finally {
      setExportBusy(null);
    }
  }

  async function confirmExportConsent() {
    if (!exportConsentChecked || !pendingExportKind) return;
    setSubmissionConsent(true);
    setExportConsentOpen(false);
    const kind = pendingExportKind;
    setPendingExportKind(null);
    await runExport(kind, true);
  }

  if (!mounted) {
    return <main className="min-h-[calc(100vh-4rem)] bg-background" aria-busy="true" />;
  }

  if (!universityId || !currentTemplateId || !selection.template || !selectionCompatible) {
    return (
      <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-surface p-6 sm:p-8">
            <p className="text-sm font-bold uppercase text-accent">Selection needed</p>
            <h1 className="mt-2 text-3xl font-bold text-main">Create Your Cover Page</h1>
            <p className="mt-4 text-sm leading-7 text-muted">Choose a university and an available compatible template before opening the editor.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/universities" className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-white">Choose university</Link>
              <Link href="/templates" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold text-primary">Browse templates</Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  if (completed) {
    return (
      <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
        <Container>
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-surface p-6 sm:p-8">
            <CheckCircle2 className="size-10 text-success" aria-hidden="true" />
            <p className="mt-4 text-sm font-bold uppercase text-accent">Information complete</p>
            <h1 className="mt-2 text-3xl font-bold text-main">Ready for preview</h1>
            <p className="mt-4 text-sm leading-7 text-muted">The cover information is valid and ready for Task 09 to build the live A4 preview. It remains in memory only and will not be sent or stored.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button type="button" onClick={() => setCompleted(null)} className="sm:w-auto">Edit information</Button>
              <Link href="/templates" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold text-primary">Change template</Link>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase text-accent">Cover information</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-main sm:text-4xl">Create Your Cover Page</h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">Enter the academic details for your cover page. Fields marked with * are required.</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-4"><p className="text-xs font-bold uppercase text-muted">University</p><p className="mt-1 text-sm font-semibold text-main">{displayUniversityName}</p>{selection.universityAcronym ? <p className="mt-1 text-xs text-muted">{selection.universityAcronym}</p> : null}</div>
            <div className="rounded-lg border border-border bg-surface p-4"><p className="text-xs font-bold uppercase text-muted">Cover theme</p><p className="mt-1 text-sm font-semibold text-main">{selection.template.name}</p>{selection.template.scope === "university-specific" ? <p className="mt-1 text-xs text-muted">UH-designed university-oriented template — not official</p> : null}<label htmlFor="template-switch" className="mt-3 block text-xs font-semibold text-main">Choose cover theme</label><select id="template-switch" value={currentTemplateId} onChange={(event) => switchTemplate(event.target.value)} className="mt-1 min-h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-main">{compatibleTemplates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}</select></div>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-lg border border-border bg-surface p-1 lg:hidden" role="tablist" aria-label="Editor view">
            <button type="button" role="tab" aria-selected={mobileView === "edit"} onClick={() => setMobileView("edit")} className={`min-h-11 rounded-md text-sm font-semibold ${mobileView === "edit" ? "bg-primary text-white" : "text-muted"}`}>Edit</button>
            <button type="button" role="tab" aria-selected={mobileView === "preview"} onClick={() => setMobileView("preview")} className={`min-h-11 rounded-md text-sm font-semibold ${mobileView === "preview" ? "bg-primary text-white" : "text-muted"}`}>Preview</button>
          </div>

          <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_520px] lg:items-start lg:gap-6">
          <form className={`${mobileView === "edit" ? "block" : "hidden"} space-y-6 lg:block`} onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <section className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-labelledby="academic-heading">
              <h2 id="academic-heading" className="text-lg font-semibold text-main">Academic Information</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div><FormLabel htmlFor="department">Department *</FormLabel><Input id="department" {...form.register("department")} aria-invalid={!!form.formState.errors.department} />{form.formState.errors.department ? <FormError className="mt-1">{form.formState.errors.department.message}</FormError> : null}</div>
                <div><FormLabel htmlFor="category">Category *</FormLabel><select id="category" {...form.register("category")} className="min-h-11 w-full rounded-md border border-border bg-surface px-3 text-base text-main outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">{academicCategories.map((category) => <option key={category} value={category}>{category}</option>)}</select>{form.formState.errors.category ? <FormError className="mt-1">{form.formState.errors.category.message}</FormError> : null}</div>
                <div className="sm:col-span-2"><FormLabel htmlFor="coverTitle">Assignment / Cover Title *</FormLabel><Input id="coverTitle" {...form.register("coverTitle")} aria-invalid={!!form.formState.errors.coverTitle} />{form.formState.errors.coverTitle ? <FormError className="mt-1">{form.formState.errors.coverTitle.message}</FormError> : null}</div>
                <div><FormLabel htmlFor="courseTitle">Course Title *</FormLabel><Input id="courseTitle" {...form.register("courseTitle")} aria-invalid={!!form.formState.errors.courseTitle} />{form.formState.errors.courseTitle ? <FormError className="mt-1">{form.formState.errors.courseTitle.message}</FormError> : null}</div>
                <div><FormLabel htmlFor="courseCode">Course Code</FormLabel><Input id="courseCode" {...form.register("courseCode")} /></div>
                <div><FormLabel htmlFor="semester">Semester</FormLabel><Input id="semester" {...form.register("semester")} /></div>
                <div><FormLabel htmlFor="section">Section</FormLabel><Input id="section" {...form.register("section")} /></div>
                <div className="sm:col-span-2"><FormLabel htmlFor="additionalInformation">Additional Academic Information</FormLabel><Textarea id="additionalInformation" {...form.register("additionalInformation")} /></div>
              </div>
            </section>

            <section className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-labelledby="student-heading">
              <h2 id="student-heading" className="text-lg font-semibold text-main">Student Information</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2"><div><FormLabel htmlFor="studentName">Student Name *</FormLabel><Input id="studentName" {...form.register("studentName")} />{form.formState.errors.studentName ? <FormError className="mt-1">{form.formState.errors.studentName.message}</FormError> : null}</div><div><FormLabel htmlFor="studentId">Student ID *</FormLabel><Input id="studentId" {...form.register("studentId")} />{form.formState.errors.studentId ? <FormError className="mt-1">{form.formState.errors.studentId.message}</FormError> : null}</div></div>
            </section>

            <section className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-labelledby="instructor-heading">
              <h2 id="instructor-heading" className="text-lg font-semibold text-main">Instructor Information</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2"><div><FormLabel htmlFor="instructorName">Instructor Name *</FormLabel><Input id="instructorName" {...form.register("instructorName")} />{form.formState.errors.instructorName ? <FormError className="mt-1">{form.formState.errors.instructorName.message}</FormError> : null}</div><div><FormLabel htmlFor="instructorDesignation">Instructor Designation</FormLabel><Input id="instructorDesignation" {...form.register("instructorDesignation")} /></div></div>
            </section>

            <section className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-labelledby="submission-heading">
              <h2 id="submission-heading" className="text-lg font-semibold text-main">Submission Information</h2>
              <div className="mt-5 max-w-sm"><FormLabel htmlFor="submissionDate">Submission Date *</FormLabel><Input id="submissionDate" type="date" {...form.register("submissionDate")} />{form.formState.errors.submissionDate ? <FormError className="mt-1">{form.formState.errors.submissionDate.message}</FormError> : null}</div>
            </section>

            <section className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-labelledby="group-heading">
              <div className="flex items-start justify-between gap-4"><div><h2 id="group-heading" className="text-lg font-semibold text-main">Group Submission</h2><p className="mt-1 text-sm text-muted">Enable this for an assignment submitted by multiple students.</p></div><label className="flex min-h-11 items-center gap-2 text-sm font-semibold text-main"><input type="checkbox" checked={groupSubmissionEnabled} onChange={(event) => { setGroupSubmissionEnabled(event.target.checked); form.setValue("groupSubmission", event.target.checked, { shouldDirty: true, shouldValidate: true }); }} className="size-5 accent-primary" />Group submission</label></div>

              {groupSubmissionEnabled ? (
                <div className="mt-5">
                  {form.formState.errors.groupMembers?.message ? <FormError className="mb-3">{form.formState.errors.groupMembers.message}</FormError> : null}
                  <div className="space-y-3">{fields.map((field, index) => (
                    <div key={field.id} className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[minmax(180px,1fr)_minmax(140px,0.7fr)_auto_auto] sm:items-end">
                      <div><FormLabel htmlFor={`member-name-${index}`}>Member Name *</FormLabel><Input id={`member-name-${index}`} {...form.register(`groupMembers.${index}.name`)} />{form.formState.errors.groupMembers?.[index]?.name ? <FormError className="mt-1">{form.formState.errors.groupMembers[index]?.name?.message}</FormError> : null}</div>
                      <div><FormLabel htmlFor={`member-id-${index}`}>Student ID *</FormLabel><Input id={`member-id-${index}`} {...form.register(`groupMembers.${index}.studentId`)} />{form.formState.errors.groupMembers?.[index]?.studentId ? <FormError className="mt-1">{form.formState.errors.groupMembers[index]?.studentId?.message}</FormError> : null}</div>
                      <label className="flex min-h-11 items-center gap-2 text-sm font-medium text-main"><input type="radio" name="representative" checked={form.getValues(`groupMembers.${index}.representative`)} onChange={() => setRepresentative(index)} />Representative</label>
                      <Button type="button" variant="outline" size="icon" aria-label={`Remove member ${index + 1}`} disabled={fields.length === 1} onClick={() => remove(index)}><Trash2 className="size-4" aria-hidden="true" /></Button>
                    </div>
                  ))}</div>
                  <Button type="button" variant="outline" className="mt-4" disabled={fields.length >= 10} onClick={() => append({ memberId: makeMemberId(), name: "", studentId: "", representative: false })}><Plus className="size-4" aria-hidden="true" />Add member</Button>
                  {fields.length >= 10 ? <p className="mt-2 text-xs text-muted">Maximum 10 group members reached.</p> : null}
                </div>
              ) : null}
            </section>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/templates" className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold text-primary">Back to templates</Link>
              <Button type="submit" onClick={submitCurrentValues} className="w-full sm:w-auto">Continue to preview readiness</Button>
            </div>
          </form>

          <aside className={`${mobileView === "preview" ? "block" : "hidden"} lg:sticky lg:top-24 lg:block`} aria-label="Live A4 cover preview">
            <div className="rounded-lg border border-border bg-surface p-4">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase text-accent">Live preview</p>
                  <p className="mt-1 text-sm font-semibold text-main">{selection.template.name}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#edf5fc] px-2 py-1 text-[11px] font-semibold text-primary">A4 · Updates live</span>
              </div>
              <div data-export-print-root className="overflow-auto rounded-md bg-[#e9eef4] p-3">
                <div className="mx-auto w-fit min-w-fit">
                  <TemplatePreview previewRef={previewRef} templateId={currentTemplateId} data={previewData} scale={mobileView === "preview" ? 0.32 : 0.52} />
                </div>
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-xs font-bold uppercase text-accent">Optional cover logo</p>
                {uploadedLogoUrl ? <img src={uploadedLogoUrl} alt="Uploaded cover logo preview" className="mt-3 max-h-24 max-w-full object-contain" /> : null}
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => void handleLogoUpload(event.target.files?.[0])} className="mt-3 block w-full text-xs text-muted file:mr-3 file:min-h-11 file:rounded-md file:border-0 file:bg-[#edf5fc] file:px-3 file:text-sm file:font-semibold file:text-primary" />
                {uploadedLogoUrl ? <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => { setUploadedLogoUrl(null); setLogoMessage(null); }}>Remove logo</Button> : null}
                {logoMessage ? <p role="status" className="mt-2 text-xs text-error">{logoMessage}</p> : null}
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-xs font-bold uppercase text-accent">Export</p>
                <p className="mt-1 text-xs leading-5 text-muted">{selection.template.name} · {selection.universityName || "Universal"}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <Button type="button" size="sm" disabled={exportBusy !== null} onClick={() => void runExport("pdf")}>{exportBusy === "pdf" ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}PDF</Button>
                  <Button type="button" variant="outline" size="sm" disabled={exportBusy !== null} onClick={() => void runExport("png")}>{exportBusy === "png" ? <LoaderCircle className="size-4 animate-spin" /> : <FileImage className="size-4" />}PNG</Button>
                  <Button type="button" variant="outline" size="sm" disabled={exportBusy !== null} onClick={() => void runExport("print")}>{exportBusy === "print" ? <LoaderCircle className="size-4 animate-spin" /> : <Printer className="size-4" />}Print</Button>
                </div>
                {exportMessage ? <p role="status" className={`mt-3 rounded-md px-3 py-2 text-xs font-medium ${exportMessage.type === "success" ? "bg-[#ecfdf3] text-success" : "bg-[#fff1f2] text-error"}`}>{exportMessage.text}</p> : null}

              </div>
              {(previewData.title.length > 250 || previewData.courseTitle.length > 200 || (previewData.groupMembers?.length ?? 0) > 10)
                ? <p className="mt-2 rounded-md bg-[#fff7ed] px-3 py-2 text-xs font-medium text-warning" role="status">Content may exceed the safe A4 area. Shorten long fields or reduce group size.</p>
                : null}
            </div>
          </aside>
          </div>
        </div>
      </Container>
      {exportConsentOpen ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-[#172b45]/45 p-4" role="presentation">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="export-consent-title"
            className="max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-surface p-5 shadow-md sm:p-6"
          >
            <p className="text-sm font-bold uppercase text-accent">Privacy and consent</p>
            <h2 id="export-consent-title" className="mt-2 text-xl font-bold text-main">
              Consent to save and export
            </h2>
            <div className="mt-4 space-y-2 text-sm leading-6 text-muted">
              <p><span className="font-semibold text-main">Collected:</span> {STUDENT_PRIVACY_NOTICE.collection}</p>
              <p><span className="font-semibold text-main">Purpose:</span> {STUDENT_PRIVACY_NOTICE.purpose}</p>
              <p><span className="font-semibold text-main">Storage and access:</span> {STUDENT_PRIVACY_NOTICE.storage} Access: {STUDENT_PRIVACY_NOTICE.access}</p>
              <p><span className="font-semibold text-main">Retention:</span> {STUDENT_PRIVACY_NOTICE.retention}</p>
              <p><span className="font-semibold text-main">Deletion/correction:</span> {STUDENT_PRIVACY_NOTICE.deletion}</p>
              <p><span className="font-semibold text-main">Sharing:</span> {STUDENT_PRIVACY_NOTICE.sharing}</p>
              <p>Privacy notice version: {STUDENT_PRIVACY_POLICY_VERSION}</p>
            </div>
            <label className="mt-4 flex min-h-11 items-start gap-3 text-sm leading-6 text-main">
              <input
                type="checkbox"
                checked={exportConsentChecked}
                onChange={(event) => setExportConsentChecked(event.target.checked)}
                className="mt-1 size-5 shrink-0 accent-primary"
              />
              I understand and consent to sending this academic information to the application database.
            </label>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setExportConsentOpen(false);
                  setExportConsentChecked(false);
                  setPendingExportKind(null);
                }}
              >
                Cancel
              </Button>
              <Button type="button" disabled={!exportConsentChecked} onClick={() => void confirmExportConsent()}>
                Consent and export
              </Button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}
