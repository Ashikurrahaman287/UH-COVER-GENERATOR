import { UniversityCoverTemplate } from "../university-cover-template";
import type { CoverTemplateData } from "@/lib/cover-template-types";
export function BracuUniversity({ data }: { data: CoverTemplateData }) { return <UniversityCoverTemplate data={data} universityName="BRAC University" universityAcronym="BRACU" variant={{ accent: "#0756A5", accentSoft: "#edf5fc", headerStyle: "band", titleSize: "text-[21pt]" }} />; }
