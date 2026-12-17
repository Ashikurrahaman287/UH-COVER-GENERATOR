import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function DuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="University of Dhaka" universityAcronym="DU" variant={{ accent: "#172B45", accentSoft: "#f2f3f5", headerStyle: "rule", titleSize: "text-[22pt]" }} />; }
