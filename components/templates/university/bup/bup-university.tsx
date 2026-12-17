import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function BupUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="Bangladesh University of Professionals" universityAcronym="BUP" variant={{ accent: "#0756A5", accentSoft: "#edf3fa", headerStyle: "band", titleSize: "text-[19pt]" }} />; }
