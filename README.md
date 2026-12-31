# NCEA Study Hub

Free NCEA guides, revision plans and practice activities for Kiwi students. The official site is the root `index.html`. Keep catalogue.js and library.js beside it. No build, account, API key or package installation is required.

## Local development

Work on `development`. Check `git status -sb` before editing. From the repository root run

```sh
python3 -m http.server 8311 --bind 127.0.0.1
```

Open http://127.0.0.1:8311/ and stop the server with Ctrl+C when finished. Keep the server local. Obtain owner approval before pushing or merging to main.

## Editing and compatibility

- Edit guides, links, sample dates and FAQ in D. P holds practice subjects, questions and internal guidance. P2 holds additional questions and notes keyed by practice subject ID. Answer indices start at zero.
- Keep existing IDs and hash routes stable. Examples include `#subjects-l2`, `#subject/l2-physics`, `#practice/maths` and `#schools`. The router also handles home, subjects, links, timetable, FAQ and contact.
- Keep `ncea-study-hub/index.html` as a relative redirect preserving the query and fragment. The original nested README.txt is historical publishing guidance. Use this existing repository.
- Review edits at phone and desktop widths. Follow each level button, open a guide, answer both quiz sets, switch tabs, expand FAQ and check the sample timetable. Verify that `/ncea-study-hub/?from=test#practice/maths` lands on the same quiz with its query intact. Check browser errors and run `git diff --check`.
- Treat embedded content as trusted source code. Review text and links before inclusion. The contact demo validates locally only. No quiz progress is stored.

## Recovery

The pre-consolidation revision is `d86ae12`. Inspect an original without changing the checkout using `git show d86ae12:index.html` or `git show d86ae12:ncea-study-hub/index.html`. An independent Git bundle was also saved outside the site. Verify with `git bundle verify /path/to/pre-001-1.bundle`.

See [changes](CHANGELOG.md) and [roadmap](ROADMAP.md).

## Past Papers and Practice Zone

- `#papers/91927/2025` selects an exam year. `#practice/91171/quiz` opens a foundation quiz. Use `exam` or `notes` for the other practice types. `#practice/archive` retains the ten original sets.
- The external assessment catalogue is a snapshot checked 30 December 2026. It covers selected subjects for 2023–26 plus 2027 specifications. It does not cover all NZQA standards or internal assessments. The initial year is 2025 for broad paper and schedule coverage.
- In catalogue.js each record has an ID, level, subject, listed version, topic, expiry flag, standard sheet and year groups. Each document is [label, exact NZQA path, optional confirmed-redaction flag]. Resolve paths only against https://www.nzqa.govt.nz. Never infer paths or save exam files in the repository.
- To refresh, follow the NZQA listing on each standard. Verify its subject, level, status and version against the current standard sheet. Copy public links under the year NZQA gives them. Preserve older entries only while still public. Confirm redaction visually. A missing flag means unknown. A missing listing means unavailable in this snapshot. The listed version does not establish which version applied to a past exam.
- library.js renders both views. Its warmups refer to one-based positions in each original bank, questions 1–5 then 6–9. Review references before reordering any original question. See [question audit](QUESTION-AUDIT.md).
- Test English AS91927 in 2024 and 2025, expired AS91027, Music at each level, Physics AS91171, and a Level 3 Statistics empty state. Check the mobile menu, back navigation and old practice links.
