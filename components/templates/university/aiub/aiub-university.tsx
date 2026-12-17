import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function AiubUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="American International University-Bangladesh" universityAcronym="AIUB" variant={{ accent: "#55A9F5", accentSoft: "#eff7ff", headerStyle: "frame", titleSize: "text-[19pt]" }} />; }
