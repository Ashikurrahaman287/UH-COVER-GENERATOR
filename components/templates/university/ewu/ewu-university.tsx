import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function EwuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="East West University" universityAcronym="EWU" variant={{ accent: "#008C98", accentSoft: "#edf7f7", headerStyle: "rule", titleSize: "text-[20pt]" }} />; }
