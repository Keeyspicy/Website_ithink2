# Roofer leads — decision-maker name research

Enrichment of `01GeminiROOFERleads` (123 UK roofing companies, Cambridge + Leeds).
Goal: find the real owner / decision-maker name for each lead.

## Output
`01GeminiROOFERleads_enriched.xlsx` — the original sheet, untouched, with three
new columns added (I, J, K):

| Column | Meaning |
|---|---|
| **Researched Owner / Decision-Maker** | The person's name found |
| **Confidence** | HIGH · MEDIUM · FIRST-NAME · LOW · PRE-FILLED |
| **Source / Notes** | Where it came from + any caveat |

The original **Decision Maker / Title** column (C) was left exactly as it was, so
nothing uncertain overwrites your data. Merge the names across yourself where you're
happy with the confidence level.

## Confidence key
- **HIGH** — named director/owner tied to the exact company, cross-checked on
  Companies House (registered office in the right town) + LinkedIn / the company's
  own website.
- **MEDIUM** — named on a directory / the company website / reviews with a good match,
  but not fully triangulated.
- **FIRST-NAME** — only a first name is publicly visible (from reviews or the website).
  Good enough to open a call ("Hi, is that Grant?"), surname still to confirm.
- **LOW** — a name exists but the company/location/domain match is uncertain — verify
  before using.
- **PRE-FILLED** — was already in the sheet; kept as-is (a few were re-verified).

## Coverage
- **62 of 120** rows now have a name (**56 newly researched** + 6 pre-filled); 58 still blank.
  - HIGH: 22 · MEDIUM: 11 · FIRST-NAME: 18 · LOW: 5 · PRE-FILLED: 6
- Note: row 31 "Atwell Roofing & Building Ltd" (atwellroofing.co.uk) resolves to a
  Wiltshire company (Chippenham/Bath), not Cambridge — the lead looks mis-located.
- The rest could not be verified. Most of the blanks are small sole-trader /
  trading-name businesses with no distinct Companies House registration and no
  owner name published anywhere indexable — several generic "[Placename] Roofing"
  entries don't map to a findable registered business at all.

## Method & limitations
- Primary source: **UK Companies House** data (surfaced via web search + the Endole /
  CompanyCheck mirrors), plus company websites, Google/Facebook reviews, LinkedIn,
  Checkatrade / TrustATrader / Yell.
- Companies House itself and most UK sites could not be fetched directly from this
  environment (egress policy / bot-blocking), so names were taken from search-result
  content. Where a name could not be confidently tied to the exact company at the
  exact town/domain, it was left blank rather than guessed — no names were invented.
- Worth a manual double-check before outreach on anything below HIGH, and on the two
  flagged as stale/liquidated (rows 87 Weatherforce, 100 Ploughcroft).
