# BLUEPRINT — Writing Lab (v1)

## 1. Purpose
A writing lab reference website that helps high school ELA students quickly find clear,
student-friendly explanations and examples of writing skills while they work on assignments.

## 2. Users & flow
- **Users:** high school ELA students (primary); teacher (shares links, prints pages).
- **Devices:** laptops/Chromebooks (primary). Layout still adapts to narrow windows and zoom for accessibility.
- **Flow:** Home → search box *or* section card → topic page → "Related pages" links →
  "Back to Writing Lab." Every page reachable in two taps from Home.
- **Walk away with:** the rule + an example they can model, right when they need it.
- **Memory between visits:** none.

## 3. Site map (26 pages + home)

| 📐 Planning & Structure (indigo) | 📚 Sources & Quotations (teal) | 🔖 MLA Style (plum) | ✏️ Style & Grammar (coral) |
|---|---|---|---|
| Types of Essays | Citing Sources | MLA Formatting | Objective Tone |
| **Thesis Statements (NEW)** | Using Quotations in Research Writing | Styling Titles | Point of View |
| Introductions | Paraphrasing & Summarizing | In-Text Citations | Avoiding Common Sentence Errors |
| Hooks | Introducing Quotations | Parenthetical Citations | Commonly Confused Words |
| Body Paragraphs | Quotations: Punctuation & Capitalization | Placing Citations | Using Prepositions |
| Transitions | Altering Quotations | Forming Source Citations | |
| Conclusions | Quoting Poetry | List of Works Cited | |

### New page: Thesis Statements
- What a thesis does; where it goes.
- **Priority:** the one-sentence preview thesis = topic + claim + preview of points
  (in body-paragraph order). Fill-in pattern, weak → better → strong, self-check list.
- How theses differ by writing type (argumentative, expository, analytical,
  persuasive, narrative, descriptive) — table using Types of Essays examples.
- Pitfalls: announcements, facts, too broad, questions.

## 4. Approved content revisions
- All citation examples updated to **MLA 9** (vol./no./pp., title case, abbreviated months,
  "editor," correct publisher, no series name as publisher, clean titles).
- MLA Formatting: date shown as *15 December 2026*; running head ½" from top of page.
- Original examples replace third-party samples (Cambridge body paragraph, IVCC quotation
  examples) in the public version. Blue Book credits kept.
- Add examples: [sic], who/that/which, Placing Citations, Quotation Punctuation &
  Capitalization, Paraphrasing (original / paraphrase / summary / too-close).
- Transitions: bridge highlights get text labels + underline styles (not color alone).
- Quoting Poetry: "(With a line break)" → "(With a stanza break)."
- Introductions/Conclusions: matched-sample links; quotation hook integrated + cited;
  "Startling Statement" sample relabeled "Statistic"; typo fixes.
- Prepositions Rule 2: on (days/dates), at (clock times), in (months/years/seasons).
- Confused Words: add its/it's, your/you're, affect/effect, then/than.
- Typos: "reader..", "an Conclusion", stray comma.

## 5. v1 must-haves vs. later
**v1:** all 26 pages + home; home-page search filter; section color system;
related-page links; mobile-first layout; print stylesheet; accessibility features below.

**Later:** Buzz-ready self-contained copies; Citation Builder (9 core elements);
practice activities per page; Comma Rules page; installable home-screen app;
teacher "print packet."

## 6. Look & feel
- Modern, professional, color-coded. Warm off-white background, charcoal text.
- Indigo `#4338CA` · Teal `#0F766E` · Plum `#86198F` · Coral `#C2410C` (all ≥ 4.5:1 on white).
- System font stack, 18px base, generous spacing, rounded cards, icons + labels.

## 7. Pathway
- **Path A:** static multi-page site (HTML/CSS/small JS) hosted on **GitHub Pages**;
  Buzz links to it. No build tools, no frameworks, no external services.
- Structure: one flat folder (changed from subfolders so GitHub's web uploader can't flatten it):
  `index.html`, `style.css`, `site.js`, and one `.html` file per topic.

## 8. Privacy & accessibility
- No logins, cookies, analytics, forms, or stored data. No student information.
- WCAG 2.1 AA target: contrast, skip link, visible focus, semantic headings,
  44px tap targets, no hover-only controls, never color alone, reduced-motion support.

## 9. Test plan
1. **Phone:** at 390px, every page is single-column with no sideways scrolling.
2. **Keyboard:** Tab from top of Home → skip link → search → every card; focus always visible.
3. **Search:** "works cited," "comma," "poem," "thesis" each find the right pages; nonsense shows "No matches."
4. **Links:** every nav, related, and back link works (automated check).
5. **Contrast:** automated accessibility scan (axe) with zero serious issues.
6. **Print:** a topic page prints cleanly without navigation.
7. **School check (teacher):** open the GitHub Pages link on a student device and inside Buzz.
