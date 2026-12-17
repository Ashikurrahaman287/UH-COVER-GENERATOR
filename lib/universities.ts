export type UniversityType = "public" | "private";

export type UniversityStatus = "active" | "coming-soon";

export type UniversityTemplateStatus = "available" | "coming-soon";

export type UniversityOptionKind = "university" | "universal" | "other";

export type University = {
  id: string;
  name: string;
  shortName: string;
  kind: UniversityOptionKind;
  type?: UniversityType;
  website?: string;
  logo?: string;
  status: UniversityStatus;
  templateStatus: UniversityTemplateStatus;
  aliases: string[];
  displayOrder: number;
};

export const universities: University[] = [
  {
    id: "ewu",
    name: "East West University",
    shortName: "EWU",
    kind: "university",
    type: "private",
    website: "https://www.ewubd.edu",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["EWU", "East-West University"],
    displayOrder: 1,
  },
  {
    id: "bracu",
    name: "BRAC University",
    shortName: "BRACU",
    kind: "university",
    type: "private",
    website: "https://www.bracu.ac.bd",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["BRACU", "BRAC"],
    displayOrder: 2,
  },
  {
    id: "nsu",
    name: "North South University",
    shortName: "NSU",
    kind: "university",
    type: "private",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["NSU"],
    displayOrder: 3,
  },
  {
    id: "aiub",
    name: "American International University-Bangladesh",
    shortName: "AIUB",
    kind: "university",
    type: "private",
    website: "https://www.aiub.edu",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["AIUB", "American International University Bangladesh"],
    displayOrder: 4,
  },
  {
    id: "iub",
    name: "Independent University, Bangladesh",
    shortName: "IUB",
    kind: "university",
    type: "private",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["IUB", "Independent University Bangladesh"],
    displayOrder: 5,
  },
  {
    id: "uiu",
    name: "United International University",
    shortName: "UIU",
    kind: "university",
    type: "private",
    website: "https://www.uiu.ac.bd",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["UIU", "United International University Bangladesh"],
    displayOrder: 6,
  },
  {
    id: "du",
    name: "University of Dhaka",
    shortName: "DU",
    kind: "university",
    type: "public",
    website: "https://www.du.ac.bd",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["DU", "Dhaka University"],
    displayOrder: 7,
  },
  {
    id: "bup",
    name: "Bangladesh University of Professionals",
    shortName: "BUP",
    kind: "university",
    type: "public",
    website: "https://www.bup.edu.bd",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["BUP", "Bangladesh University of Professionals"],
    displayOrder: 8,
  },
  {
    id: "ju",
    name: "Jahangirnagar University",
    shortName: "JU",
    kind: "university",
    type: "public",
    website: "https://juniv.edu",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["JU", "Jahangir Nagar University"],
    displayOrder: 9,
  },
  {
    id: "jnu",
    name: "Jagannath University",
    shortName: "JNU",
    kind: "university",
    type: "public",
    website: "https://jnu.ac.bd",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["JNU", "Jagannath University Bangladesh"],
    displayOrder: 10,
  },
  {
    id: "universal",
    name: "Universal",
    shortName: "UH",
    kind: "universal",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["Universal Template", "General Template", "Any University"],
    displayOrder: 11,
  },
  {
    id: "other",
    name: "Other University",
    shortName: "Other",
    kind: "other",
    status: "active",
    templateStatus: "coming-soon",
    aliases: ["Other Institution", "Another University", "Not listed"],
    displayOrder: 12,
  },
];

export function normalizeUniversitySearch(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function searchUniversities(query: string): University[] {
  const normalizedQuery = normalizeUniversitySearch(query);

  if (!normalizedQuery) {
    return universities;
  }

  return universities.filter((university) => {
    const searchableValues = [
      university.name,
      university.shortName,
      ...university.aliases,
    ].map(normalizeUniversitySearch);

    return searchableValues.some((value) => value.includes(normalizedQuery));
  });
}

export function getUniversityById(id: string): University | undefined {
  return universities.find((university) => university.id === id);
}
