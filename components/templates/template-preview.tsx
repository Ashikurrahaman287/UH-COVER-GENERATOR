import { createElement, type Ref } from "react";
import type { CoverTemplateData } from "@/lib/cover-template-types";
import { getTemplateRenderer, isTemplateRendererId } from "./renderer-registry";

export function TemplatePreview({
  templateId,
  data,
  scale = 1,
  previewRef,
}: {
  templateId: string;
  data: CoverTemplateData;
  scale?: number;
  previewRef?: Ref<HTMLDivElement>;
}) {
  if (!isTemplateRendererId(templateId)) {
    return (
      <div className="grid size-full min-h-40 place-items-center rounded-md border border-dashed border-border bg-surface text-sm text-muted">
        Template preview unavailable
      </div>
    );
  }

  const Renderer = getTemplateRenderer(templateId);
  if (!Renderer) {
    return (
      <div className="grid size-full min-h-40 place-items-center rounded-md border border-dashed border-border bg-surface text-sm text-muted">
        Template preview unavailable
      </div>
    );
  }

  return (
    <div
      ref={previewRef}
      className="uh-template-preview-shell"
      style={{ width: `${210 * scale}mm`, height: `${297 * scale}mm` }}
      aria-label="A4 template preview"
    >
      <div
        className="uh-template-preview-scale"
        style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {createElement(Renderer, { data })}
      </div>
    </div>
  );
}
