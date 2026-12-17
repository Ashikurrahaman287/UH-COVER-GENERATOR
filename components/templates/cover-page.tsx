import type { ReactNode } from "react";
import {
  A4_HEIGHT_MM,
  A4_WIDTH_MM,
  type CoverTemplateData,
} from "@/lib/cover-template-types";

export function CoverPage({
  data,
  children,
  className = "",
}: {
  data: CoverTemplateData;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      data-a4-cover="true"
      aria-label={`${data.title} - ${data.academicCategory} cover page`}
      className={`uh-a4-cover relative overflow-hidden bg-white text-main ${className}`}
      style={{
        width: `${A4_WIDTH_MM}mm`,
        height: `${A4_HEIGHT_MM}mm`,
        aspectRatio: `${A4_WIDTH_MM} / ${A4_HEIGHT_MM}`,
      }}
    >
      {children}
    </article>
  );
}
