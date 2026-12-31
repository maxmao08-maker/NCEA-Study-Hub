# Phase 003.1.1 · Four-template pilot validation

**Outcome** — Internal checks passed. Owner acceptance pending. No teacher moderation, psychometric calibration or NZQA approval is claimed.

## Design and recovery

The accepted questions.js remains byte-identical to the pre-pilot file. Its 25 permanent IDs, schema, original answers and written marking guidance are unchanged. The active standard mappings are inherited from the accepted Level 2 modules. No retired questions are involved.

variants.js builds one temporary item from the original ID and an integer seed in 0–4095. Version 1 permutes the seed using an odd multiplier modulo 4096, then selects bounded values from the resulting digits. Four scenario choices rotate with the seed. This is a reproducible exercise sequence, not a security mechanism. A new card starts at a random seed. Subsequent clicks advance by one and wrap after a full cycle. A separate visit can repeat a seed.

The generated ID contains the original ID, template version and seed. To reproduce qs-123-v1-286 in the browser console, use makeVariant("qs-123",286). This gives a 1.8 kg vehicle slowing from −16 to −2 m/s in 0.2 s. The average net force is +126 N. The website stores no generated collection and does not persist responses.

quiz.js renders the four supported originals and their variants with six disclosure sections. Only the quick explanation opens automatically on a correct answer. Changing the response closes the sections. Switching between variations replaces only the selected exercise and clears the previous response. Unrelated written items retain their model answers and self-assessment guidance. index.html loads the engine and scopes the added styles to exercises.

## Exhaustive numerical checks

Run `node validate-variants.cjs` from the repository root. No third-party dependencies are needed. Validation enumerated every seed in memory without saving generated questions. The pass count reflects numerical parameter tuples, excluding scenario names and seeds from distinctness checks.

| Parent | Scope | Constraints | Tested / passed | Answer range |
| --- | --- | --- | ---: | --- |
| qs-102 | AS91267 v3 · Core · percentages | Event count 7–70, total 80–143, distractor total 17 higher | 4096 / 4096 | 4.90–87.50% |
| qs-103 | AS91267 v3 · Applied · relative risk | Events 18–21 of 60–75 and 7–10 of 80–95 | 4096 / 4096 | 1.92–4.75 |
| qs-121 | AS91171 v2 · Core · signed momentum | Mass 0.2–3.3 kg, speed 1.1–7.4 m/s, either direction | 4096 / 4096 | −24.42 to +24.42 kg·m/s |
| qs-123 | AS91171 v2 · Applied · average net force | Mass 0.5–2.0 kg, initial speed 9–16 m/s, final 1–8 m/s, time 0.2–0.5 s, no reversal | 4096 / 4096 | −142.50 to +150.00 N |

The generated questions use original settings. See the [probability standard](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91267.pdf) and [mechanics standard](https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91171.pdf) for scope.

- The percentage oracle used the complementary count. Relative risk used separate observed proportions and an integer cross-product check. The independent rounding routine used integer quotient and remainder.
- Momentum was checked by direct multiplication using the signed decimal velocity. Force was checked by subtracting final and initial momenta before dividing by time. Each slowing scenario produced a force opposing motion.
- All 16,384 IDs and prompts were distinct. Each seed regenerated the same full record. Out-of-range, fractional, missing and non-numeric seed inputs and an unsupported template were rejected.
- The tests checked the prompt values, intermediate values in worked steps, final rounded answer, direction and applicable units. The six explanation layers were also exercised in Chrome. Explanatory text was reviewed at template level. Individual variants did not receive teacher review.
- The generators retain their parent’s Core or Applied difficulty and the same reasoning steps. Numerical complexity can vary. Difficulty is an internal description, not an NCEA grade or an empirical measure of student performance.

## Input policy

Generated answers use two decimal places, nearest hundredth with half ties away from zero. Values in the same rounding interval are accepted, including a more precise answer. The four originals retain their original precision with a small numerical comparison allowance. Students may omit the indicated unit. Percentage values use percentage points, relative risk uses a dimensionless number, and force uses N. Momentum accepts kg·m/s, kg m/s and equivalent N·s notation. Unit conversion and symbolic expressions are outside this pilot.

The checks exercised matching units, wrong units, signed answers, values inside and outside tolerance, incorrect answers, blanks and retries. A wrong unit does not receive a correct result.

## Browser regression

Chrome passed at 375, 390, 768, 1024 and 1366 CSS pixels. All four controls were tested at each width, including a keyboard-triggered switch, blank state, changed prompt, correct and incorrect inputs, six expanded explanations, and return to the original. No horizontal overflow was detected in the tested states.

All 25 original items passed their existing key and schema checks. Browser tests covered 13 automatically checked items and 12 self-assessed responses, the five module selectors, all 44 guides, empty quiz states, exam and notes views, old bookmarks and the unchanged 2,290 public resource links. Resource rendering was tested locally. External downloads were not retested. Responsive menu checks included keyboard operation, reduced motion and transitions between desktop and compact layouts.

The checks do not replace physical-device testing, Safari or Firefox testing, teacher review or classroom trials. No additional subjects, levels, templates or stored questions were added.
