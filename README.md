# NCEA Study Hub

Free NCEA guides, revision plans and practice activities for Kiwi students. The official site is the root `index.html`. It includes all styles, data and JavaScript. No build, account, API key or package installation is required.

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
