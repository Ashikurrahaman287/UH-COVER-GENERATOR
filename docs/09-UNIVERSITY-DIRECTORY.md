# Bangladesh University Directory

**Project:** UH Cover Studio
**Status:** Task 04 implementation specification, expanded for Task 14.6

## 1. Purpose

The university directory provides a local, typed source for institution selection. It does not create or modify Supabase records.

## 2. Data Model

University records use stable IDs and include:

- Full and short names
- Optional institution type
- Optional official website and logo references
- Directory status
- Template availability status
- Search aliases
- Display order

## 3. Initial Records

The directory includes East West University, BRAC University, North South University, AIUB, IUB, UIU, University of Dhaka, Bangladesh University of Professionals, Jahangirnagar University, and Jagannath University.

It also includes Universal and Other University options.

No record claims official university endorsement or specialized template compliance. All initial specialized template statuses are `coming-soon`.

## 3.1 UGC Expansion

The centralized directory has been expanded to the UGC public, private and international university listings:

- 61 public university records.
- 117 private university records.
- 3 international university records.
- 181 unique university records total.
- 10 preserved priority university IDs with existing specialized UH templates.
- Universal and Other University remain separate non-directory workflow options.

Records without a usable UGC website value keep `officialWebsite` and `website` as `undefined`. Missing values are not replaced with guessed domains. UGC detail URLs remain the source references.

## 4. Search

Search normalizes leading/trailing whitespace and repeated whitespace, ignores letter case, and matches names, acronyms, and aliases.

## 5. Selection

Selections are temporary workflow state stored in browser session storage. Other University names are also temporary and are not added to the permanent directory. This task does not collect or submit student information.

## 6. Future Compatibility

Additional universities, logos, departments, university-specific templates, and formatting rules can be added through the centralized `lib/universities.ts` data source without duplicating directory records in components.
