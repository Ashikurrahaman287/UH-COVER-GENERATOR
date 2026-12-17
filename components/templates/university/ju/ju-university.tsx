import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function JuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="Jahangirnagar University" universityAcronym="JU" variant={{ accent: "#64748B", accentSoft: "#f2f4f6", headerStyle: "split", titleSize: "text-[20pt]" }} />; }
