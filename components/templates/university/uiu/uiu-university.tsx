import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function UiuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="United International University" universityAcronym="UIU" variant={{ accent: "#008C98", accentSoft: "#eff8f8", headerStyle: "frame", titleSize: "text-[20pt]" }} />; }
