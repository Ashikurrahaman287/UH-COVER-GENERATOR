export type UniversityType = "public" | "private" | "international";
export type UniversityCategory = "public" | "private" | "international";
export type UniversityStatus = "active" | "coming-soon" | "unclear";
export type UniversityListingStatus = "listed" | "restricted" | "programmes-not-started" | "closed" | "suspended" | "unclear";
export type UniversityTemplateStatus = "available" | "coming-soon";
export type UniversityOptionKind = "university" | "universal" | "other";
export type University = {
  id: string;
  name: string;
  shortName?: string;
  kind: UniversityOptionKind;
  category?: UniversityCategory;
  type?: UniversityType;
  website?: string;
  officialWebsite?: string;
  location?: string;
  sourceUrl: string;
  verifiedAt: string;
  status: UniversityStatus;
  listingStatus?: UniversityListingStatus;
  templateStatus: UniversityTemplateStatus;
  aliases: string[];
  displayOrder: number;
};
export const universities: University[] = [
  {
    id: "du", name: "University of Dhaka", shortName: "DU", kind: "university", category: "public", type: "public", website: "https://www.du.ac.bd", officialWebsite: "https://www.du.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["DU", "Dhaka University"], displayOrder: 1,
  },
  {
    id: "ugc-public-university-of-rajshahi", name: "University of Rajshahi", kind: "university", category: "public", type: "public", website: "https://www.ru.ac.bd", officialWebsite: "https://www.ru.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 2,
  },
  {
    id: "ugc-public-bangladesh-agricultural-university", name: "Bangladesh Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.bau.edu.bd", officialWebsite: "https://www.bau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 3,
  },
  {
    id: "ugc-public-bangladesh-university-of-engineering-technology", name: "Bangladesh University of Engineering & Technology", kind: "university", category: "public", type: "public", website: "https://www.buet.ac.bd", officialWebsite: "https://www.buet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 4,
  },
  {
    id: "ugc-public-university-of-chittagong", name: "University of Chittagong", kind: "university", category: "public", type: "public", website: "https://www.cu.ac.bd", officialWebsite: "https://www.cu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 5,
  },
  {
    id: "ju", name: "Jahangirnagar University", shortName: "JU", kind: "university", category: "public", type: "public", website: "https://www.juniv.edu", officialWebsite: "https://www.juniv.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["JU", "Jahangir Nagar University"], displayOrder: 6,
  },
  {
    id: "ugc-public-islamic-university-bangladesh", name: "Islamic University, Bangladesh", kind: "university", category: "public", type: "public", website: "https://www.iu.ac.bd", officialWebsite: "https://www.iu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 7,
  },
  {
    id: "ugc-public-shahjalal-university-of-science-technology", name: "Shahjalal University of Science & Technology", kind: "university", category: "public", type: "public", website: "https://www.sust.edu", officialWebsite: "https://www.sust.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 8,
  },
  {
    id: "ugc-public-khulna-university", name: "Khulna University", kind: "university", category: "public", type: "public", website: "https://www.ku.ac.bd", officialWebsite: "https://www.ku.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 9,
  },
  {
    id: "ugc-public-national-university", name: "National University", kind: "university", category: "public", type: "public", website: "https://www.nu.edu.bd", officialWebsite: "https://www.nu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 10,
  },
  {
    id: "ugc-public-bangladesh-open-university", name: "Bangladesh Open University", kind: "university", category: "public", type: "public", website: "https://www.bou.ac.bd", officialWebsite: "https://www.bou.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 11,
  },
  {
    id: "ugc-public-bangladesh-medical-university", name: "Bangladesh Medical University", kind: "university", category: "public", type: "public", website: "https://www.bmu.ac.bd", officialWebsite: "https://www.bmu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 12,
  },
  {
    id: "ugc-public-gazipur-agricultural-university", name: "Gazipur Agricultural University", kind: "university", category: "public", type: "public", website: "https://gau.edu.bd/", officialWebsite: "https://gau.edu.bd/", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 13,
  },
  {
    id: "ugc-public-hajee-mohammad-danesh-science-technology-university", name: "Hajee Mohammad Danesh Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.hstu.ac.bd", officialWebsite: "https://www.hstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 14,
  },
  {
    id: "ugc-public-mawlana-bhashani-science-technology-university", name: "Mawlana Bhashani Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.mbstu.ac.bd", officialWebsite: "https://www.mbstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 15,
  },
  {
    id: "ugc-public-patuakhali-science-and-technology-university", name: "Patuakhali Science And Technology University", kind: "university", category: "public", type: "public", website: "https://www.pstu.ac.bd", officialWebsite: "https://www.pstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 16,
  },
  {
    id: "ugc-public-sher-e-bangla-agricultural-university", name: "Sher-e-Bangla Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.sau.edu.bd", officialWebsite: "https://www.sau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 17,
  },
  {
    id: "ugc-public-chittagong-university-of-engineering-technology-cuet", name: "Chittagong University of Engineering & Technology (CUET)", kind: "university", category: "public", type: "public", website: "https://www.cuet.ac.bd", officialWebsite: "https://www.cuet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 18,
  },
  {
    id: "ugc-public-rajshahi-university-of-engineering-technology-ruet", name: "Rajshahi University of Engineering & Technology (RUET)", kind: "university", category: "public", type: "public", website: "https://www.ruet.ac.bd", officialWebsite: "https://www.ruet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 19,
  },
  {
    id: "ugc-public-khulna-university-of-engineering-technology-kuet", name: "Khulna University of Engineering & Technology (KUET)", kind: "university", category: "public", type: "public", website: "https://www.kuet.ac.bd", officialWebsite: "https://www.kuet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 20,
  },
  {
    id: "ugc-public-dhaka-university-of-engineering-technology-duet", name: "Dhaka University of Engineering & Technology (DUET)", kind: "university", category: "public", type: "public", website: "https://www.duet.ac.bd", officialWebsite: "https://www.duet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 21,
  },
  {
    id: "ugc-public-noakhali-science-technology-university", name: "Noakhali Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.nstu.edu.bd", officialWebsite: "https://www.nstu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 22,
  },
  {
    id: "jnu", name: "Jagannath University", shortName: "JNU", kind: "university", category: "public", type: "public", website: "https://www.jnu.ac.bd", officialWebsite: "https://www.jnu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["JNU", "Jagannath University Bangladesh"], displayOrder: 23,
  },
  {
    id: "ugc-public-comilla-university", name: "Comilla University", kind: "university", category: "public", type: "public", website: "https://www.cou.ac.bd", officialWebsite: "https://www.cou.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 24,
  },
  {
    id: "ugc-public-jatiya-kabi-kazi-nazrul-islam-university", name: "Jatiya Kabi Kazi Nazrul Islam University", kind: "university", category: "public", type: "public", website: "https://www.jkkniu.edu.bd", officialWebsite: "https://www.jkkniu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 25,
  },
  {
    id: "ugc-public-chittagong-veterinary-and-animal-sciences-university", name: "Chittagong Veterinary and Animal Sciences University", kind: "university", category: "public", type: "public", website: "https://www.cvasu.ac.bd", officialWebsite: "https://www.cvasu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 26,
  },
  {
    id: "ugc-public-sylhet-agricultural-university", name: "Sylhet Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.sau.ac.bd", officialWebsite: "https://www.sau.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 27,
  },
  {
    id: "ugc-public-jessore-university-of-science-technology", name: "Jessore University of Science & Technology", kind: "university", category: "public", type: "public", website: "https://www.just.edu.bd", officialWebsite: "https://www.just.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 28,
  },
  {
    id: "ugc-public-pabna-university-of-science-and-technology", name: "Pabna University of Science and Technology", kind: "university", category: "public", type: "public", website: "https://www.pust.ac.bd", officialWebsite: "https://www.pust.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 29,
  },
  {
    id: "ugc-public-begum-rokeya-university-rangpur", name: "Begum Rokeya University, Rangpur", kind: "university", category: "public", type: "public", website: "https://www.brur.ac.bd", officialWebsite: "https://www.brur.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 30,
  },
  {
    id: "bup", name: "Bangladesh University of Professionals", shortName: "BUP", kind: "university", category: "public", type: "public", website: "https://www.bup.edu.bd", officialWebsite: "https://www.bup.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["BUP", "Bangladesh University of Professionals"], displayOrder: 31,
  },
  {
    id: "ugc-public-gopalganj-science-technology-university", name: "Gopalganj Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.gstu.edu.bd", officialWebsite: "https://www.gstu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 32,
  },
  {
    id: "ugc-public-bangladesh-university-of-textiles", name: "Bangladesh University of Textiles", kind: "university", category: "public", type: "public", website: "https://www.butex.edu.bd", officialWebsite: "https://www.butex.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 33,
  },
  {
    id: "ugc-public-university-of-barishal", name: "University of Barishal", kind: "university", category: "public", type: "public", website: "https://www.bu.ac.bd", officialWebsite: "https://www.bu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 34,
  },
  {
    id: "ugc-public-rangamati-science-and-technology-university", name: "Rangamati Science and Technology University", kind: "university", category: "public", type: "public", website: "https://www.rmstu.edu.bd", officialWebsite: "https://www.rmstu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 35,
  },
  {
    id: "ugc-public-bangladesh-maritime-university", name: "Bangladesh Maritime University", kind: "university", category: "public", type: "public", website: "https://bmu.edu.bd/", officialWebsite: "https://bmu.edu.bd/", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 36,
  },
  {
    id: "ugc-public-islamic-arabic-university", name: "Islamic Arabic University", kind: "university", category: "public", type: "public", website: "https://www.iau.edu.bd", officialWebsite: "https://www.iau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 37,
  },
  {
    id: "ugc-public-chittagong-medical-university", name: "Chittagong Medical University", kind: "university", category: "public", type: "public", website: "https://www.cmu.edu.bd", officialWebsite: "https://www.cmu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 38,
  },
  {
    id: "ugc-public-rajshahi-medical-university", name: "Rajshahi Medical University", kind: "university", category: "public", type: "public", website: "https://www.rmu.edu.bd", officialWebsite: "https://www.rmu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 39,
  },
  {
    id: "ugc-public-rabindra-university-bangladesh", name: "Rabindra University, Bangladesh", kind: "university", category: "public", type: "public", website: "https://www.rub.ac.bd", officialWebsite: "https://www.rub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 40,
  },
  {
    id: "ugc-public-university-of-frontier-technology-bangladesh", name: "University of Frontier Technology, Bangladesh", kind: "university", category: "public", type: "public", website: "https://www.uftb.ac.bd", officialWebsite: "https://www.uftb.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 41,
  },
  {
    id: "ugc-public-netrokona-university", name: "Netrokona University", kind: "university", category: "public", type: "public", website: "https://neu.ac.bd/", officialWebsite: "https://neu.ac.bd/", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 42,
  },
  {
    id: "ugc-public-khulna-agricultural-university", name: "Khulna Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.kau.edu.bd", officialWebsite: "https://www.kau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 43,
  },
  {
    id: "ugc-public-jamalpur-science-technology-university", name: "Jamalpur Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.jstu.ac.bd", officialWebsite: "https://www.jstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 44,
  },
  {
    id: "ugc-public-sylhet-medical-university-sylhet", name: "Sylhet Medical University, Sylhet", kind: "university", category: "public", type: "public", website: "https://www.bsfmmu.edu.bd", officialWebsite: "https://www.bsfmmu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 45,
  },
  {
    id: "ugc-public-aviation-and-aerospace-university-bangladesh", name: "Aviation And Aerospace University, Bangladesh", kind: "university", category: "public", type: "public", website: "https://www.aaub.edu.bd", officialWebsite: "https://www.aaub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 46,
  },
  {
    id: "ugc-public-chandpur-science-and-technology-university", name: "Chandpur Science and Technology University", kind: "university", category: "public", type: "public", website: "https://www.cstu.ac.bd", officialWebsite: "https://www.cstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 47,
  },
  {
    id: "ugc-public-kishoreganj-university", name: "Kishoreganj University", kind: "university", category: "public", type: "public", website: "https://bsmru.ac.bd.", officialWebsite: "https://bsmru.ac.bd.", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 48,
  },
  {
    id: "ugc-public-hobiganj-agricultural-university", name: "Hobiganj Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.hau.ac.bd", officialWebsite: "https://www.hau.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 49,
  },
  {
    id: "ugc-public-khulna-medical-university-khulna", name: "Khulna Medical University, Khulna", kind: "university", category: "public", type: "public", website: "https://www.shmu.ac.bd", officialWebsite: "https://www.shmu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 50,
  },
  {
    id: "ugc-public-kurigram-agricultural-university", name: "Kurigram Agricultural University", kind: "university", category: "public", type: "public", website: "https://www.kuriau.edu.bd", officialWebsite: "https://www.kuriau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 51,
  },
  {
    id: "ugc-public-sunamganj-science-and-technology-university", name: "Sunamganj Science and Technology University", kind: "university", category: "public", type: "public", website: "https://www.sstu.ac.bd", officialWebsite: "https://www.sstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 52,
  },
  {
    id: "ugc-public-pirojpur-science-technology-university", name: "Pirojpur Science & Technology University", kind: "university", category: "public", type: "public", website: "https://www.prstu.ac.bd", officialWebsite: "https://www.prstu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 53,
  },
  {
    id: "ugc-public-naogaon-university", name: "Naogaon  University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 54,
  },
  {
    id: "ugc-public-meherpur-university", name: "Meherpur University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 55,
  },
  {
    id: "ugc-public-university-of-bogura", name: "University of Bogura", kind: "university", category: "public", type: "public", website: "https://www.ub.ac.bd", officialWebsite: "https://www.ub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 56,
  },
  {
    id: "ugc-public-dhaka-central-university", name: "Dhaka Central University", kind: "university", category: "public", type: "public", website: "https://dcu.ac.bd", officialWebsite: "https://dcu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 57,
  },
  {
    id: "ugc-public-thakurgaon-university", name: "Thakurgaon University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 58,
  },
  {
    id: "ugc-public-lakshmipur-science-technology-university", name: "Lakshmipur Science & Technology University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 59,
  },
  {
    id: "ugc-public-narayanganj-science-and-technology-university", name: "Narayanganj Science and Technology University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 60,
  },
  {
    id: "ugc-public-shariatpur-agricultural-university", name: "Shariatpur Agricultural University", kind: "university", category: "public", type: "public", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/public-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 61,
  },
  {
    id: "nsu", name: "North South University", shortName: "NSU", kind: "university", category: "private", type: "private", website: "https://www.northsouth.edu", officialWebsite: "https://www.northsouth.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["NSU"], displayOrder: 62,
  },
  {
    id: "ugc-private-university-of-science-technology-chittagong", name: "University of Science & Technology Chittagong", kind: "university", category: "private", type: "private", website: "https://www.ustc.edu.bd", officialWebsite: "https://www.ustc.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 63,
  },
  {
    id: "iub", name: "Independent University, Bangladesh", shortName: "IUB", kind: "university", category: "private", type: "private", website: "https://www.iub.edu.bd", officialWebsite: "https://www.iub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["IUB", "Independent University Bangladesh"], displayOrder: 64,
  },
  {
    id: "ugc-private-central-women-s-university", name: "Central Women's University", kind: "university", category: "private", type: "private", website: "https://www.cwu.edu.bd", officialWebsite: "https://www.cwu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 65,
  },
  {
    id: "ugc-private-international-university-of-business-agriculture-technology", name: "International University of Business Agriculture & Technology", kind: "university", category: "private", type: "private", website: "https://www.iubat.edu", officialWebsite: "https://www.iubat.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 66,
  },
  {
    id: "ugc-private-international-islamic-university-chittagong", name: "International Islamic University Chittagong", kind: "university", category: "private", type: "private", website: "https://www.iiuc.ac.bd", officialWebsite: "https://www.iiuc.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 67,
  },
  {
    id: "ugc-private-ahsanullah-university-of-science-and-technology", name: "Ahsanullah University of Science and Technology", kind: "university", category: "private", type: "private", website: "https://www.aust.edu", officialWebsite: "https://www.aust.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 68,
  },
  {
    id: "aiub", name: "American International University-Bangladesh", shortName: "AIUB", kind: "university", category: "private", type: "private", website: "https://www.aiub.ac.bd", officialWebsite: "https://www.aiub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["AIUB", "American International University Bangladesh"], displayOrder: 69,
  },
  {
    id: "ewu", name: "East West University", shortName: "EWU", kind: "university", category: "private", type: "private", website: "https://www.ewubd.edu", officialWebsite: "https://www.ewubd.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["EWU", "East-West University"], displayOrder: 70,
  },
  {
    id: "ugc-private-university-of-asia-pacific", name: "University of Asia Pacific", kind: "university", category: "private", type: "private", website: "https://www.uap-bd.edu", officialWebsite: "https://www.uap-bd.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 71,
  },
  {
    id: "ugc-private-gono-bishwabidyalay", name: "Gono Bishwabidyalay", kind: "university", category: "private", type: "private", website: "https://www.gonouniversity.edu.bd", officialWebsite: "https://www.gonouniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 72,
  },
  {
    id: "ugc-private-the-people-s-university-of-bangladesh", name: "The People's University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.pub.ac.bd", officialWebsite: "https://www.pub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 73,
  },
  {
    id: "ugc-private-asian-university-of-bangladesh", name: "Asian University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.aub.ac.bd", officialWebsite: "https://www.aub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 74,
  },
  {
    id: "ugc-private-dhaka-international-university", name: "Dhaka International University", kind: "university", category: "private", type: "private", website: "https://www.diu.ac", officialWebsite: "https://www.diu.ac", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 75,
  },
  {
    id: "ugc-private-manarat-international-university", name: "Manarat International University", kind: "university", category: "private", type: "private", website: "https://www.manarat.ac.bd", officialWebsite: "https://www.manarat.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 76,
  },
  {
    id: "bracu", name: "BRAC University", shortName: "BRACU", kind: "university", category: "private", type: "private", website: "https://www.bracu.ac.bd", officialWebsite: "https://www.bracu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["BRACU", "BRAC"], displayOrder: 77,
  },
  {
    id: "ugc-private-bangladesh-university", name: "Bangladesh University", kind: "university", category: "private", type: "private", website: "https://www.bu.edu.bd", officialWebsite: "https://www.bu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 78,
  },
  {
    id: "ugc-private-leading-university", name: "Leading University", kind: "university", category: "private", type: "private", website: "https://www.lus.ac.bd", officialWebsite: "https://www.lus.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 79,
  },
  {
    id: "ugc-private-bgc-trust-university-bangladesh", name: "BGC Trust University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.bgctub.ac.bd", officialWebsite: "https://www.bgctub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 80,
  },
  {
    id: "ugc-private-sylhet-international-university", name: "Sylhet International University", kind: "university", category: "private", type: "private", website: "https://www.siu.edu.bd", officialWebsite: "https://www.siu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 81,
  },
  {
    id: "ugc-private-university-of-development-alternative", name: "University of Development Alternative", kind: "university", category: "private", type: "private", website: "https://www.uoda.edu.bd", officialWebsite: "https://www.uoda.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 82,
  },
  {
    id: "ugc-private-premier-university", name: "Premier University", kind: "university", category: "private", type: "private", website: "https://www.puc.ac.bd", officialWebsite: "https://www.puc.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 83,
  },
  {
    id: "ugc-private-southeast-university", name: "Southeast University", kind: "university", category: "private", type: "private", website: "https://www.seu.edu.bd", officialWebsite: "https://www.seu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 84,
  },
  {
    id: "ugc-private-daffodil-international-university", name: "Daffodil International University", kind: "university", category: "private", type: "private", website: "https://www.daffodilvarsity.edu.bd", officialWebsite: "https://www.daffodilvarsity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 85,
  },
  {
    id: "ugc-private-stamford-university-bangladesh", name: "Stamford University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.stamforduniversity.edu.bd", officialWebsite: "https://www.stamforduniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 86,
  },
  {
    id: "ugc-private-state-university-of-bangladesh-sub", name: "State University of Bangladesh (SUB)", kind: "university", category: "private", type: "private", website: "https://www.sub.ac.bd", officialWebsite: "https://www.sub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 87,
  },
  {
    id: "ugc-private-city-university", name: "City University", kind: "university", category: "private", type: "private", website: "https://www.cityuniversity.ac.bd", officialWebsite: "https://www.cityuniversity.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 88,
  },
  {
    id: "ugc-private-prime-university", name: "Prime University", kind: "university", category: "private", type: "private", website: "https://www.primeuniversity.edu.bd", officialWebsite: "https://www.primeuniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 89,
  },
  {
    id: "ugc-private-northern-university-bangladesh", name: "Northern University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.nub.ac.bd", officialWebsite: "https://www.nub.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 90,
  },
  {
    id: "ugc-private-southern-university-bangladesh", name: "Southern University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.southern.edu.bd", officialWebsite: "https://www.southern.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 91,
  },
  {
    id: "ugc-private-green-university-of-bangladesh", name: "Green University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.green.edu.bd", officialWebsite: "https://www.green.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 92,
  },
  {
    id: "ugc-private-pundra-university-of-science-technology", name: "Pundra University of Science & Technology", kind: "university", category: "private", type: "private", website: "https://www.pundrauniversity.ac.bd", officialWebsite: "https://www.pundrauniversity.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 93,
  },
  {
    id: "ugc-private-world-university-of-bangladesh", name: "World University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.wub.edu.bd", officialWebsite: "https://www.wub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 94,
  },
  {
    id: "ugc-private-shanto-mariam-university-of-creative-technology", name: "Shanto-Mariam University of Creative Technology", kind: "university", category: "private", type: "private", website: "https://www.smuct.ac.bd", officialWebsite: "https://www.smuct.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 95,
  },
  {
    id: "ugc-private-the-millennium-university", name: "The Millennium University", kind: "university", category: "private", type: "private", website: "https://www.themillenniumuniversity.edu.bd", officialWebsite: "https://www.themillenniumuniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 96,
  },
  {
    id: "ugc-private-eastern-university", name: "Eastern University", kind: "university", category: "private", type: "private", website: "https://www.easternuni.edu.bd", officialWebsite: "https://www.easternuni.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 97,
  },
  {
    id: "ugc-private-metropolitan-university", name: "Metropolitan University", kind: "university", category: "private", type: "private", website: "https://www.metrouni.edu.bd", officialWebsite: "https://www.metrouni.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 98,
  },
  {
    id: "ugc-private-uttara-university", name: "Uttara University", kind: "university", category: "private", type: "private", website: "https://www.uttarauniversity.edu.bd", officialWebsite: "https://www.uttarauniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 99,
  },
  {
    id: "uiu", name: "United International University", shortName: "UIU", kind: "university", category: "private", type: "private", website: "https://www.uiu.ac.bd", officialWebsite: "https://www.uiu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["UIU", "United International University Bangladesh"], displayOrder: 100,
  },
  {
    id: "ugc-private-university-of-south-asia", name: "University of South Asia", kind: "university", category: "private", type: "private", website: "https://www.southasiauni.ac.bd", officialWebsite: "https://www.southasiauni.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 101,
  },
  {
    id: "ugc-private-victoria-university-of-bangladesh", name: "Victoria University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.vub.edu.bd", officialWebsite: "https://www.vub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 102,
  },
  {
    id: "ugc-private-bangladesh-university-of-business-technology-bubt", name: "Bangladesh University of Business & Technology (BUBT)", kind: "university", category: "private", type: "private", website: "https://www.bubt.edu.bd", officialWebsite: "https://www.bubt.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 103,
  },
  {
    id: "ugc-private-presidency-university", name: "Presidency University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 104,
  },
  {
    id: "ugc-private-university-of-information-technology-sciences", name: "University of Information Technology & Sciences", kind: "university", category: "private", type: "private", website: "https://www.uits.edu.bd", officialWebsite: "https://www.uits.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 105,
  },
  {
    id: "ugc-private-primeasia-university", name: "Primeasia University", kind: "university", category: "private", type: "private", website: "https://www.primeasia.edu.bd", officialWebsite: "https://www.primeasia.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 106,
  },
  {
    id: "ugc-private-royal-university-of-dhaka", name: "Royal University of Dhaka", kind: "university", category: "private", type: "private", website: "https://www.royal.edu.bd", officialWebsite: "https://www.royal.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 107,
  },
  {
    id: "ugc-private-university-of-liberal-arts-bangladesh", name: "University of Liberal Arts Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.ulab.edu.bd", officialWebsite: "https://www.ulab.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 108,
  },
  {
    id: "ugc-private-atish-dipankar-university-of-science-technology", name: "Atish Dipankar University of Science & Technology", kind: "university", category: "private", type: "private", website: "https://www.adust.edu.bd", officialWebsite: "https://www.adust.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 109,
  },
  {
    id: "ugc-private-bangladesh-islami-university", name: "Bangladesh Islami University", kind: "university", category: "private", type: "private", website: "https://www.biu.ac.bd", officialWebsite: "https://www.biu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 110,
  },
  {
    id: "ugc-private-asa-university-bangladesh", name: "ASA University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.asaub.edu.bd", officialWebsite: "https://www.asaub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 111,
  },
  {
    id: "ugc-private-east-delta-university", name: "East Delta University", kind: "university", category: "private", type: "private", website: "https://www.eastdelta.edu.bd", officialWebsite: "https://www.eastdelta.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 112,
  },
  {
    id: "ugc-private-european-university-of-bangladesh", name: "European University of Bangladesh", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 113,
  },
  {
    id: "ugc-private-varendra-university", name: "Varendra University", kind: "university", category: "private", type: "private", website: "https://www.vu.edu.bd", officialWebsite: "https://www.vu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 114,
  },
  {
    id: "ugc-private-hamdard-university-bangladesh", name: "Hamdard University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.hamdarduniversity.edu.bd", officialWebsite: "https://www.hamdarduniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 115,
  },
  {
    id: "ugc-private-bgmea-university-of-fashion-technology-buft", name: "BGMEA University of Fashion & Technology(BUFT)", kind: "university", category: "private", type: "private", website: "https://www.buft.edu.bd", officialWebsite: "https://www.buft.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 116,
  },
  {
    id: "ugc-private-north-east-university-bangladesh", name: "North East University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.neub.edu.bd", officialWebsite: "https://www.neub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 117,
  },
  {
    id: "ugc-private-first-capital-university-of-bangladesh", name: "First Capital University of  Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.fcub.edu.bd", officialWebsite: "https://www.fcub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 118,
  },
  {
    id: "ugc-private-ishakha-international-university-bangladesh", name: "Ishakha International University, Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.ishakha.edu.bd", officialWebsite: "https://www.ishakha.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 119,
  },
  {
    id: "ugc-private-z-h-sikder-university-of-science-technology", name: "Z.H Sikder University of Science & Technology", kind: "university", category: "private", type: "private", website: "https://www.zhsust.edu.bd", officialWebsite: "https://www.zhsust.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 120,
  },
  {
    id: "ugc-private-exim-bank-agricultural-university-bangladesh", name: "Exim Bank Agricultural University, Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.ebaub.edu.bd", officialWebsite: "https://www.ebaub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 121,
  },
  {
    id: "ugc-private-north-western-university", name: "North Western University", kind: "university", category: "private", type: "private", website: "https://www.nwu.ac.bd", officialWebsite: "https://www.nwu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 122,
  },
  {
    id: "ugc-private-khwaja-yunus-ali-university", name: "Khwaja Yunus Ali University", kind: "university", category: "private", type: "private", website: "https://www.kyau.edu.bd", officialWebsite: "https://www.kyau.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 123,
  },
  {
    id: "ugc-private-sonargaon-university", name: "Sonargaon University", kind: "university", category: "private", type: "private", website: "https://www.su.edu.bd", officialWebsite: "https://www.su.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 124,
  },
  {
    id: "ugc-private-feni-university", name: "Feni University", kind: "university", category: "private", type: "private", website: "https://www.feniuniversity.ac.bd", officialWebsite: "https://www.feniuniversity.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 125,
  },
  {
    id: "ugc-private-britannia-university", name: "Britannia University", kind: "university", category: "private", type: "private", website: "https://www.britannia.edu.bd", officialWebsite: "https://www.britannia.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 126,
  },
  {
    id: "ugc-private-port-city-international-university", name: "Port City International University", kind: "university", category: "private", type: "private", website: "https://www.portcity.edu.bd", officialWebsite: "https://www.portcity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 127,
  },
  {
    id: "ugc-private-bangladesh-university-of-health-sciences", name: "Bangladesh University of Health Sciences", kind: "university", category: "private", type: "private", website: "https://www.buhs.ac.bd", officialWebsite: "https://www.buhs.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 128,
  },
  {
    id: "ugc-private-chittagong-independent-university", name: "Chittagong Independent University", kind: "university", category: "private", type: "private", website: "https://www.ciu.edu.bd", officialWebsite: "https://www.ciu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 129,
  },
  {
    id: "ugc-private-notre-dame-university-bangladesh", name: "Notre Dame University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.ndub.edu.bd", officialWebsite: "https://www.ndub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 130,
  },
  {
    id: "ugc-private-times-university-bangladesh", name: "Times University, Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.timesuniversitybd.com", officialWebsite: "https://www.timesuniversitybd.com", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 131,
  },
  {
    id: "ugc-private-north-bengal-international-university", name: "North Bengal International University", kind: "university", category: "private", type: "private", website: "https://www.nbiu.edu.bd", officialWebsite: "https://www.nbiu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 132,
  },
  {
    id: "ugc-private-fareast-international-university", name: "Fareast International University", kind: "university", category: "private", type: "private", website: "https://www.fiu.edu.bd", officialWebsite: "https://www.fiu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 133,
  },
  {
    id: "ugc-private-rajshahi-science-technology-university-rstu-natore", name: "Rajshahi Science & Technology University (RSTU), Natore", kind: "university", category: "private", type: "private", website: "https://www.rstu.edu.bd", officialWebsite: "https://www.rstu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 134,
  },
  {
    id: "ugc-private-brahmaputra-international-university", name: "Brahmaputra International University", kind: "university", category: "private", type: "private", website: "https://www.briu.ac.bd", officialWebsite: "https://www.briu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 135,
  },
  {
    id: "ugc-private-cox-s-bazar-international-university", name: "Cox's Bazar International University", kind: "university", category: "private", type: "private", website: "https://www.cbiu.ac.bd", officialWebsite: "https://www.cbiu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 136,
  },
  {
    id: "ugc-private-r-p-shaha-university", name: "R. P. Shaha University", kind: "university", category: "private", type: "private", website: "https://www.rpsu.edu.bd", officialWebsite: "https://www.rpsu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 137,
  },
  {
    id: "ugc-private-german-university-bangladesh", name: "German University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.gub.edu.bd", officialWebsite: "https://www.gub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 138,
  },
  {
    id: "ugc-private-global-university-bangladesh", name: "Global University Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.globaluniversity.edu.bd", officialWebsite: "https://www.globaluniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 139,
  },
  {
    id: "ugc-private-ccn-university-of-science-technology", name: "CCN University of Science & Technology", kind: "university", category: "private", type: "private", website: "https://www.ccnust.ac.bd", officialWebsite: "https://www.ccnust.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 140,
  },
  {
    id: "ugc-private-bangladesh-army-university-of-science-and-technology-baust-saidpur", name: "Bangladesh Army University of Science and Technology (BAUST), Saidpur", kind: "university", category: "private", type: "private", website: "https://www.baust.edu.bd", officialWebsite: "https://www.baust.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 141,
  },
  {
    id: "ugc-private-bangladesh-army-university-of-engineering-and-technology-bauet-qadirabad", name: "Bangladesh Army University of Engineering and Technology (BAUET), Qadirabad", kind: "university", category: "private", type: "private", website: "https://www.bauet.ac.bd", officialWebsite: "https://www.bauet.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 142,
  },
  {
    id: "ugc-private-bangladesh-army-international-university-of-science-technology-baiust-comilla", name: "Bangladesh Army International University of Science & Technology(BAIUST) ,Comilla", kind: "university", category: "private", type: "private", website: "https://www.baiust.ac.bd", officialWebsite: "https://www.baiust.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 143,
  },
  {
    id: "ugc-private-university-of-scholars", name: "University of Scholars", kind: "university", category: "private", type: "private", website: "https://www.ius.edu.bd", officialWebsite: "https://www.ius.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 144,
  },
  {
    id: "ugc-private-canadian-university-of-bangladesh", name: "Canadian University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.cub.edu.bd", officialWebsite: "https://www.cub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 145,
  },
  {
    id: "ugc-private-n-p-i-university-of-bangladesh", name: "N.P.I University of Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.npiub.edu.bd", officialWebsite: "https://www.npiub.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 146,
  },
  {
    id: "ugc-private-northern-university-of-business-technology-khulna", name: "Northern University of Business & Technology, Khulna", kind: "university", category: "private", type: "private", website: "https://www.nubtkhulna.ac.bd", officialWebsite: "https://www.nubtkhulna.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 147,
  },
  {
    id: "ugc-private-rabindra-maitree-university-kushtia", name: "Rabindra Maitree University, Kushtia", kind: "university", category: "private", type: "private", website: "https://www.rmu.ac.bd", officialWebsite: "https://www.rmu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 148,
  },
  {
    id: "ugc-private-university-of-creative-technology-chittagong", name: "University of Creative Technology, Chittagong", kind: "university", category: "private", type: "private", website: "https://www.uctc.edu.bd", officialWebsite: "https://www.uctc.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 149,
  },
  {
    id: "ugc-private-central-university-of-science-and-technology", name: "Central  University of Science and Technology", kind: "university", category: "private", type: "private", website: "https://www.cust.ac.bd", officialWebsite: "https://www.cust.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 150,
  },
  {
    id: "ugc-private-tagore-university-of-creative-arts-uttara-dhaka-bangladesh", name: "Tagore University of Creative Arts, Uttara, Dhaka, Bangladesh", kind: "university", category: "private", type: "private", website: "https://www.tuca.edu.bd", officialWebsite: "https://www.tuca.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 151,
  },
  {
    id: "ugc-private-university-of-global-village", name: "University of Global Village", kind: "university", category: "private", type: "private", website: "https://www.ugv.edu.bd", officialWebsite: "https://www.ugv.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 152,
  },
  {
    id: "ugc-private-rupayan-a-k-m-shamsuzzoha-university", name: "Rupayan A.K.M Shamsuzzoha University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 153,
  },
  {
    id: "ugc-private-anwer-khan-modern-university", name: "Anwer  Khan  Modern  University", kind: "university", category: "private", type: "private", website: "https://www.akmu.edu.bd", officialWebsite: "https://www.akmu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 154,
  },
  {
    id: "ugc-private-znrf-university-of-management-sciences", name: "ZNRF University of Management Sciences", kind: "university", category: "private", type: "private", website: "https://www.zums.edu.bd", officialWebsite: "https://www.zums.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 155,
  },
  {
    id: "ugc-private-ahsania-mission-university-of-science-and-technology", name: "Ahsania Mission University of Science and Technology", kind: "university", category: "private", type: "private", website: "https://www.amust.ac.bd", officialWebsite: "https://www.amust.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 156,
  },
  {
    id: "ugc-private-khulna-khan-bahadur-ahsanullah-university", name: "Khulna Khan Bahadur Ahsanullah University", kind: "university", category: "private", type: "private", website: "https://www.kkbau.ac.bd", officialWebsite: "https://www.kkbau.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 157,
  },
  {
    id: "ugc-private-bandarban-university", name: "Bandarban University", kind: "university", category: "private", type: "private", website: "https://www.bubban.ac.bd", officialWebsite: "https://www.bubban.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 158,
  },
  {
    id: "ugc-private-shah-makhdum-management-university-rajshahi", name: "Shah Makhdum Management University, Rajshahi", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 159,
  },
  {
    id: "ugc-private-trust-university-barishal", name: "Trust University, Barishal", kind: "university", category: "private", type: "private", website: "https://www.trustuniversity.edu.bd", officialWebsite: "https://www.trustuniversity.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 160,
  },
  {
    id: "ugc-private-international-standard-university", name: "International Standard University", kind: "university", category: "private", type: "private", website: "https://www.isu.ac.bd", officialWebsite: "https://www.isu.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 161,
  },
  {
    id: "ugc-private-university-of-brahmanbaria", name: "University of Brahmanbaria", kind: "university", category: "private", type: "private", website: "https://www.uob.edu.bd", officialWebsite: "https://www.uob.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 162,
  },
  {
    id: "ugc-private-university-of-skill-enrichment-and-technology", name: "University of Skill Enrichment and Technology", kind: "university", category: "private", type: "private", website: "https://www.uset.ac.bd", officialWebsite: "https://www.uset.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 163,
  },
  {
    id: "ugc-private-microland-university-of-science-and-technology", name: "Microland University of Science and Technology", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 164,
  },
  {
    id: "ugc-private-r-t-m-al-kabir-technical-university", name: "R.T.M Al-Kabir Technical University", kind: "university", category: "private", type: "private", website: "https://www.rtm-aktu.edu.bd", officialWebsite: "https://www.rtm-aktu.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 165,
  },
  {
    id: "ugc-private-dr-momtaz-begum-university-of-science-and-technology-must", name: "Dr. Momtaz Begum University of Science and Technology (MUST)", kind: "university", category: "private", type: "private", website: "https://www.must.ac.bd", officialWebsite: "https://www.must.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 166,
  },
  {
    id: "ugc-private-chattogram-bgmea-university-of-fashion-and-technology", name: "Chattogram BGMEA University of Fashion and Technology", kind: "university", category: "private", type: "private", website: "https://www.cbuft.edu.bd", officialWebsite: "https://www.cbuft.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 167,
  },
  {
    id: "ugc-private-bangladesh-army-university-of-science-and-technology-khulna", name: "Bangladesh Army University of Science and Technology, Khulna", kind: "university", category: "private", type: "private", website: "https://www.baustkhulna.ac.bd", officialWebsite: "https://www.baustkhulna.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 168,
  },
  {
    id: "ugc-private-teesta-university-rangpur", name: "Teesta University, Rangpur", kind: "university", category: "private", type: "private", website: "https://www.teestauniversity.ac.bd", officialWebsite: "https://www.teestauniversity.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 169,
  },
  {
    id: "ugc-private-international-islami-university-of-science-and-technology-bangladesh-iiustb", name: "International Islami University of Science and Technology Bangladesh (IIUSTB)", kind: "university", category: "private", type: "private", website: "https://www.iiustb.ac.bd", officialWebsite: "https://www.iiustb.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 170,
  },
  {
    id: "ugc-private-lalon-university-of-science-and-arts", name: "Lalon University of Science and Arts", kind: "university", category: "private", type: "private", website: "https://lusa.ac.bd", officialWebsite: "https://lusa.ac.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 171,
  },
  {
    id: "ugc-private-justice-abu-zafar-siddiquie-science-and-technology-university-kustia", name: "Justice Abu Zafar Siddiquie Science and Technology University, Kustia", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 172,
  },
  {
    id: "ugc-private-grameen-university", name: "Grameen University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 173,
  },
  {
    id: "ugc-private-ibais-university", name: "IBAIS University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 174,
  },
  {
    id: "ugc-private-the-university-of-comilla", name: "The University of Comilla", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 175,
  },
  {
    id: "ugc-private-queens-university", name: "Queens University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 176,
  },
  {
    id: "ugc-private-america-bangladesh-university", name: "America Bangladesh University", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 177,
  },
  {
    id: "ugc-private-eco-university-of-science-and-technology-eust", name: "Eco University of Science and Technology (EUST)", kind: "university", category: "private", type: "private", website: undefined, officialWebsite: undefined, location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/private-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 178,
  },
  {
    id: "ugc-international-islamic-university-of-technology-iut-gazipur", name: "Islamic University of Technology (IUT), Gazipur", kind: "university", category: "international", type: "international", website: "https://www.iutoic-dhaka.edu", officialWebsite: "https://www.iutoic-dhaka.edu", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/international-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 179,
  },
  {
    id: "ugc-international-asian-university-for-women", name: "Asian University for Women", kind: "university", category: "international", type: "international", website: "https://www.auw.edu.bd", officialWebsite: "https://www.auw.edu.bd", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/international-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 180,
  },
  {
    id: "ugc-international-south-asian-university", name: "South Asian University", kind: "university", category: "international", type: "international", website: "https://www.southasianuniversity.org", officialWebsite: "https://www.southasianuniversity.org", location: undefined, sourceUrl: "http://www.ugc-universities.gov.bd/international-universities", verifiedAt: "2026-12-17", status: "active", templateStatus: "coming-soon", aliases: [], displayOrder: 181,
  },
  { id: "universal", name: "Universal", shortName: "UH", kind: "universal", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["Universal Template", "General Template", "Any University"], displayOrder: 182 },
  { id: "other", name: "Other University", shortName: "Other", kind: "other", sourceUrl: "", verifiedAt: "2026-12-17", status: "active", templateStatus: "available", aliases: ["Other Institution", "Another University", "Not listed"], displayOrder: 183 },
];
export function normalizeUniversitySearch(value: string): string { return value.trim().toLowerCase().replace(/\s+/g, " "); }
export function searchUniversities(query: string): University[] { const normalizedQuery = normalizeUniversitySearch(query); if (!normalizedQuery) return universities; return universities.filter((university) => [university.name, university.shortName ?? "", ...university.aliases].map(normalizeUniversitySearch).some((value) => value.includes(normalizedQuery))); }
export function getUniversityById(id: string): University | undefined { return universities.find((university) => university.id === id); }

export function getUniversitiesByCategory(category: UniversityCategory): University[] {
  return universities.filter((university) => university.kind === "university" && university.category === category);
}

export function getUniversityListingStatus(university: University): UniversityListingStatus {
  return university.kind === "university"
    ? (university.listingStatus ?? "unclear")
    : "listed";
}
