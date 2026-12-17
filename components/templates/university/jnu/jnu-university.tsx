import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function JnuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="Jagannath University" universityAcronym="JNU" variant={{ accent: "#172B45", accentSoft: "#eef1f4", headerStyle: "frame", titleSize: "text-[21pt]" }} />; }
