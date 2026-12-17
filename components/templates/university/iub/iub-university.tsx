import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function IubUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="Independent University, Bangladesh" universityAcronym="IUB" variant={{ accent: "#0756A5", accentSoft: "#f2f6fb", headerStyle: "rule", titleSize: "text-[19pt]" }} />; }
