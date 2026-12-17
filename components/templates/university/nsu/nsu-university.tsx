import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function NsuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="North South University" universityAcronym="NSU" variant={{ accent: "#172B45", accentSoft: "#f1f4f7", headerStyle: "split", titleSize: "text-[22pt]" }} />; }
