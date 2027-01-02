# Film Turning Points — current editorial audit
**2 January 2027 · authoritative current snapshot**

## Reconciled archive count

| Component | Current unique entries |
| --- | ---: |
| Historical spine: 10 chronological editions | 93 |
| Curator’s collection: 34 studies, of which 3 revisit existing core cases | 31 |
| Expanded collection: 12 genre chapters | 310 |
| **Total** | **434** |

The earlier total of 437 was accurate for the pre-cut snapshot. Commit [af8150a](https://github.com/mattbatcheldor/film-turning-points/commit/af8150ae20f8312151fbe992f27fc3f63dd1566a) deliberately removed seven core cases that did not satisfy the turning-point criterion: fil-054, fil-067, fil-068, fil-072, fil-074, fil-077 and fil-094. The seven-case cut brought the archive to 430. The four approved sci-fi additions bring the current count to 434; the 93 remaining core IDs, 31 new companion studies and 310 genre records are represented in the central index. No reinstatement or renumbering was required.

| Chronological edition | Current core cases |
| --- | ---: |
| 01 Invention and the first audiences | 9 |
| 02 Studios, sound and Hollywood form | 10 |
| 03 War, decrees and new waves | 13 |
| 04 New cinemas and the end of the Code | 9 |
| 05 New Hollywood and the blockbuster | 7 |
| 06 Home video, effects and the franchise | 8 |
| 07 Digital effects and independent cinema | 15 |
| 08 Streaming begins | 11 |
| 09 Shared universes and platforms | 6 |
| 10 Pandemic windows, awards and AI | 5 |
| **Total** | **93** |

## Structural verification

- 434 searchable index rows (93 core, 31 companion and 310 genre); no duplicated core IDs or duplicate exact title/year combinations across the indexed records.
- 34 curator studies, including three core revisits; all 68 companion claim-ledger records accounted for.
- 310 genre case records; one claim-ledger record per case; source register matches the case sources; all 310 case anchors resolve.
- All 93 core cases have an image-credit entry (local photographs or linked video/title-card treatments); 37 currently retained local photo records are in the original image source register.
- All 28 HTML pages checked for relative link, asset and anchor targets in the repository, with no broken targets detected. Repaired two malformed film-specific BFI URLs on genre cards and split 26 compound core citations into separate clickable hyperlinks (external destination availability not comprehensively tested). This verifies static repository consistency, not live deployment, regional playback or external media rights.
- All case counts on the public-facing index and collection are reconciled to 434, including the corrected curator-page core statistic.

## Source and editorial verification

The updated [claim ledger](collection/claim-ledger.csv) and [source register](collection/source-register.csv) now include 495 source records (332 distinct URLs) for the genre collection. 30 priority genre studies were checked against film-specific sources (including the BFI, AFI, film archives, official distributors, production companies and festival catalogues); 19 studies received improved citations, two malformed BFI URLs were repaired and five further studies received a focused external-source check, and four new sci-fi cases were reviewed against film-specific sources. Irrelevant or weak genre-list references were removed where identified (for example Patlabor 2, Memories of Murder, The Tree of Life and the horror-film references).

The [case-by-case verification register](collection/editorial-verification.csv) tracks all 310 genre studies, structural status, source coverage, independently reviewed source URLs and the precise scope of each review. 238 cases include a film-specific source candidate; 72 rely on contextual/list sources and should be prioritised for stronger film-specific evidence. The latter count is a triage measure based on source metadata, not a finding that contextual references are necessarily wrong.

Film identification and relevant creative context were checked for the priority cases. Remaining historical assertions and analytical interpretations require individual evaluation; no unsupported blanket verification is claimed. This audit does not independently verify every external URL, image licence or legacy claim. An opinion about a film's significance remains an editorial judgement rather than a settled empirical conclusion.


## Approved sci-fi/action expansion · 2 January 2027

Four previously absent films were selected and approved as additional studies in the science fiction and speculative cinema chapter; the new [seven-study selection](collection/scifi/#seven-standout-studies) cross-links Blade Runner, Inception and Kill Bill: Vol. 1 as well as the four additions. The records are linked to action without duplicating them in the count.

| New case | Edition | Turning-point rationale |
| --- | ---: | --- |
| [The Abyss](collection/scifi/#the-abyss) | 06 | CGI as an expressive presence in live-action cinema; verified visual-effects Academy Award and technical history. |
| [Strange Days](collection/scifi/#strange-days) | 07 | Immersive subjective cinematography and the politics of mediated experience. |
| [Starship Troopers](collection/scifi/#starship-troopers) | 07 | Militaristic spectacle as political satire; documented shift of Tippett Studio to a full-CG facility. |
| [The Fifth Element](collection/scifi/#the-fifth-element) | 07 | European comic-book, fashion and production design in a colourful sci-fi blockbuster; Cannes technical recognition. |

The science-fiction chapter now contains 28 genre studies, and stale related-entry tallies on the science-fiction, art and comedy chapter pages have been corrected to match their actual links. The historical edition 06 and 07 expansion lists now contain 43 and 42 genre records respectively. All four new case records carry at least three reviewed film-specific citations, with links to the source register, claim ledger and editorial verification register. No new artwork or media rights claims are introduced. Significance statements remain editorial interpretations.

---

## Historical expansion record (preserved for provenance)

# Film Turning Points — historical editorial review, 27 December 2026 (before seven core cuts)
The ten original chronological editions contain 100 unique core cases, each with a registered contextual image and evidence section. The core case IDs and contents remain intact. This is a structural audit, not a fresh fact-check of every legacy citation or licence.

 | Edition | Core cases |
 | --- | ---: |
 | 01 Invention and the first audiences | 9 |
 | 02 Studios, sound and Hollywood form | 10 |
 | 03 War, decrees and new waves | 13 |
 | 04 New cinemas and the end of the Code | 9 |
 | 05 New Hollywood and the blockbuster | 7 |
 | 06 Home video, effects and the franchise | 9 |
 | 07 Digital effects and independent cinema | 16 |
 | 08 Streaming begins | 11 |
 | 09 Shared universes and platforms | 8 |
 | 10 Pandemic windows, awards and AI | 8 |
 | Total | 100 |

## Curator’s collection
Added 31 companion studies, linked to the era editions and searchable from the central index. The collection has 34 film studies (17 action, 12 additional science fiction, 5 director studies); 3 revisit existing core cases (Terminator 2, The Matrix, Crouching Tiger, Hidden Dragon). The central index contains 131 unique studies. The curator’s note paraphrases Matthew's stated connection to action and science fiction; seven director pathways reflect his stated favourite filmmakers. Sources back film identification, production and creative decisions; assessments of significance are editorial.

See [spotlight case data](spotlight/cases.json), [claim ledger](spotlight/claim-ledger.csv) and [image sources](spotlight/image-sources.csv). Original image registry remains in [image-sources.csv](image-sources.csv).

## Expanded archive · depth over ranking
Added 256 new original editorial studies, creating 387 unique searchable archive entries (100 original cases, 31 companion studies, 256 new studies). The original ten era editions and case IDs remain intact. Each of the 12 genre chapters has a link into the historical spine. All new entries have source links located in BFI, AFI, film archives, festival programmes, official distributors or scholarly film reference material. Those sources establish identity or critical context; the editorial creative-move and significance statements have not received a full independent claim-by-claim audit. Years follow the commonly cited debut or release year, with occasional differences across festival and distribution records. The Jack Nicholson lens is cross-linked rather than counted as separate cases.

| Genre chapter | New entries |
|---|---:|
| Origins & silent cinema | 15 |
| Anime & manga adaptations | 30 |
| Animation & stop motion | 13 |
| Film noir & crime | 24 |
| Horror & the uncanny | 24 |
| Action & adventure | 21 |
| Science fiction & speculative cinema | 24 |
| Global art cinema & experiment | 43 |
| Musicals & comedy | 13 |
| Drama, stars & society | 23 |
| Documentary & nonfiction | 11 |
| Westerns, war & epics | 15 |

[Case data](collection/cases.json) · [Source register](collection/source-register.csv) · [Claim ledger](collection/claim-ledger.csv)

Illustration: assets/genre-images/cinema-atmospheres.webp contains 12 original AI-generated chapter mood images, not film stills.

## Comedy and Transformers expansion · 27 December 2026
Added 32 source-linked studies: 30 comedies and two distinct Transformers films (1986 animated feature and 2007 live-action franchise adaptation). At that stage the archive contained 419 unique entries: 100 core cases, 31 existing companions, 288 genre studies. Comedy & musicals contains 43 new genre studies; animation contains 14; action contains 22. The 1986 and 2007 cases are cross-linked with science fiction and action without duplicating case IDs. The two requested films receive prominent chapter features. Dates follow release-year conventions; interpretations remain editorial and individual claim-level research is ongoing.

## Tarantino pathway · 27 December 2026
Added 18 source-linked records, bringing the pre-cut archive to 437 unique entries (100 core cases, 31 existing companion studies, 306 genre studies). The dedicated pathway links 20 entries, including the original Pulp Fiction case and existing Kill Bill: Vol. 1. It distinguishes 10 individual theatrical feature releases, 4 writer/story credits, 2 collaborative directing credits, an unfinished early film, the Grindhouse exhibition, the combined Kill Bill release and the animated short. Excludes acting-only cameos, producer-only projects, unverified early fragments and television episodes. The 2026 Cliff Booth screenplay study is contemporary; long-term impact is not yet established.

