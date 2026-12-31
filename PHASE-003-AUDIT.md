# NCEA Study Hub · Level 2 question audit

**Phase 003.0–003.1 · Owner review · Baseline ae9c458**

25 original items across five modules. All have undergone internal checks. None have been reviewed by a teacher or approved by NZQA. The official standard sheets below establish scope. They are not sources for the scenarios, answers or marking guidance. These exercises sample specific skills and do not establish a grade or cover a complete standard.

## Scope and content review

The item numbers below are the numeric part of each permanent ID, for example qs-101. Multiple-choice letters refer to displayed order. The site stores the answer text. The check compared the separately selected option position to that text. Numeric checks used independently calculated values. Written checks compared the example response with the prompt and its evidence or reasoning criteria. They are not an external moderation process.

### Mathematics and Statistics · [AS91267 v3](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91267.pdf)

Two-way tables, relative frequencies and relative risk. The four observed cells sum to 120.

| ID | Key or evidence checked |
| --- | --- |
| 101 | C. The late subset contains 20 journeys, 12 coastal. Reverse conditioning would use 40. |
| 102 | 30%. Complement check gives 100 × (1 − 28/40). The answer field takes 30. |
| 103 | 3. Cross-product check gives (12 × 80)/(40 × 8). |
| 104 | 0.767. The only excluded cell is 28 on-time coast trips. 1 − 28/120 rounds to the given decimal. |
| 105 | A drop of 20 percentage points relative to 30% gives two thirds. Require a distinction between observed groups and causation plus a plausible confounder. |

### English · [AS91100 v2](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91100.pdf)

Close reading of the new passage *Last shift*. Alternative readings are valid when supported by the text.

| ID | Key or evidence checked |
| --- | --- |
| 106 | B. Recounting a known total directly extends the task. Other details lack the same evidence of deliberate delay. |
| 107 | The machines are given a human response. Link the choice of verb to mood. |
| 108 | The showroom comparison and the worn peg provide contrasting images. Explain the implication. |
| 109 | Use at least two beats of the final action to link sentence pacing to expectation and reversal. |
| 110 | Follow concealment and display of the peg. A supported interpretation need not use the model’s idea of pride. |

### Biology · [AS91156 v2](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91156.pdf)

Cellular transport. Questions distinguish net movement, continuing molecular motion and energy use.

| ID | Key or evidence checked |
| --- | --- |
| 111 | D. Water moves net outwards because the external water potential is lower. |
| 112 | Water entry expands the vacuole. Wall resistance permits turgor pressure to rise. |
| 113 | A. Equilibrium permits equal average opposing flows. |
| 114 | A small non-polar molecule can diffuse through the bilayer. Consumption maintains an inward gradient. |
| 115 | Uphill ion uptake depends on direct or indirect energy input. Osmosis can continue without ATP if a water potential difference persists. |

### Chemistry · [AS91164 v2](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91164.pdf)

Bonding and electrical conductivity. The key distinction is whether charge carriers are mobile.

| ID | Key or evidence checked |
| --- | --- |
| 116 | B. Delocalised electrons move through copper. Ion cores remain in lattice positions. |
| 117 | Ions in solid salt vibrate but lack bulk mobility under the stated conditions. |
| 118 | C. Brittle, high-melting material with conduction only after melting fits an ionic lattice. |
| 119 | Hydrated ions carry charge. Neutral dissolved sugar molecules do not supply comparable carriers. |
| 120 | Graphite has mobile electrons along layers. Pure diamond has a four-bond network without comparable carriers. |

### Physics · [AS91171 v2](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91171.pdf)

One-dimensional momentum and impulse. Positive is right. External horizontal impulse is negligible.

| ID | Key or evidence checked |
| --- | --- |
| 121 | −0.40 kg·m/s. Mass times speed gives magnitude 0.40 and leftward motion sets the sign. |
| 122 | +2 m/s. An independent weighted-velocity check gives 4 + 0.40 × (−1 − 4)/1.00. |
| 123 | −15 N. B gains 0.40 × (2 − (−1)) = 1.2 N·s. A receives the opposite impulse over 0.080 s. |
| 124 | C. The paired contact forces are opposite at each instant and act for equal times. |
| 125 | The reduced-mass check gives ½ × (0.60 × 0.40/1.00) × 5² = 3 J lost from translational motion, matching 5 J initially and 2 J finally. Require an energy transfer explanation. |

## Data contract

questions.js defines practiceModules and expands the shared fields into questionBank. Each record has a permanent ID, module ID, curriculum, level, subject, standard and version, topic, references, context, difficulty, type, prompt, answer, ordered steps and review status. Choices add options, calculations specify units or format, and written tasks add guidance. Only change an item to teacher-reviewed after actual review. Core, Applied and Stretch describe task demand only.

quiz.js renders and checks responses. Active items must match curriculum, level, subject, standard and version. Keep IDs stable and recheck content if an official version changes. No student responses are transmitted or saved. Navigating away clears answers.

## Functional test record

Chrome at 375, 390, 768, 1024 and 1366 pixels passed the following checks.

- 25 unique question IDs and prompts. Only the five selected Level 2 standards have exercises. The other 118 non-expired standards retain empty quiz states.
- Seven multiple-choice and six calculation items tested with blank, incorrect and correct responses. Numerical checks also covered invalid text and negative signs. Correct responses reveal explanations. A changed response clears previous feedback.
- Six short answers and six analytical items tested for editable text, retained text while opening guidance and absence of automatic grading.
- All 44 guide pages rendered. All 2,290 paper links rendered from the unchanged catalogue. No external PDF availability check was repeated.
- Subject selection, redirects, legacy subdirectory links, keyboard navigation, reduced motion and resizing passed. No horizontal overflow or JavaScript errors observed in the tested views.

Physical devices, Safari, Firefox and teacher moderation remain untested. The retired question bank was not used. Further levels and the approximate 80-question target await owner acceptance.
