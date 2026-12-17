import type { CoverTemplateData } from "@/lib/cover-template-types";

export function TemplateLogo({
  data,
  className = "h-16 w-16 object-contain",
  alt = "",
}: {
  data: CoverTemplateData;
  className?: string;
  alt?: string;
}) {
  if (!data.universityLogoUrl) return null;
  return <img src={data.universityLogoUrl} alt={alt} className={`${className} object-contain`} />;
}
