import assert from "node:assert/strict";
import test from "node:test";
import {
  getUniversityById,
  getUniversityListingStatus,
  normalizeUniversitySearch,
  searchUniversities,
  universities,
} from "../lib/universities.ts";

test("directory has stable unique IDs", () => {
  const ids = universities.map((university) => university.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("normalizes case and whitespace", () => {
  assert.equal(normalizeUniversitySearch("  North   SOUTH  "), "north south");
});

test("searches full names case-insensitively", () => {
  const results = searchUniversities("DHAKA");
  assert.equal(results.some((university) => university.id === "du"), true);
});

test("searches abbreviations and aliases", () => {
  assert.equal(searchUniversities("bracu").some((item) => item.id === "bracu"), true);
  assert.equal(searchUniversities("east-west").some((item) => item.id === "ewu"), true);
});

test("returns an empty result for unmatched queries", () => {
  assert.deepEqual(searchUniversities("not a university"), []);
});

test("all 10 universities search by full name and acronym", () => {
  const directoryUniversities = universities.filter((university) => university.kind === "university");

  for (const university of directoryUniversities) {
    assert.equal(
      searchUniversities(university.name).some((result) => result.id === university.id),
      true,
      `${university.name} should match by full name`,
    );
    if (university.shortName) {
      assert.equal(
        searchUniversities(university.shortName).some((result) => result.id === university.id),
        true,
        `${university.shortName} should match by acronym`,
      );
    }
  }
});

test("defined university website fields use HTTPS URLs", () => {
  const universitiesWithWebsite = universities.filter(
    (university) => university.kind === "university" && university.website,
  );
  for (const university of universitiesWithWebsite) {
    assert.equal(new URL(university.website!).protocol, "https:");
    assert.equal(university.website!.includes(","), false);
  }
});

test("directory matches UGC category totals and has no duplicate names", () => {
  const universityRecords = universities.filter((university) => university.kind === "university");
  assert.equal(universityRecords.filter((university) => university.category === "public").length, 61);
  assert.equal(universityRecords.filter((university) => university.category === "private").length, 117);
  assert.equal(universityRecords.filter((university) => university.category === "international").length, 3);
  assert.equal(universityRecords.length, 181);
  const normalizedNames = universityRecords.map((university) => university.name.trim().toLowerCase());
  assert.equal(new Set(normalizedNames).size, normalizedNames.length);
});

test("returns Universal and Other options", () => {
  assert.equal(getUniversityById("universal")?.kind, "universal");
  assert.equal(getUniversityById("other")?.kind, "other");
});

test("UGC records explicitly default to unclear listing status", () => {
  const records = universities.filter((university) => university.kind === "university");
  assert.equal(records.every((university) => getUniversityListingStatus(university) === "unclear"), true);
});
