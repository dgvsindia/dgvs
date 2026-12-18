# GS Mock Test

A Testbook-style website with free mock tests for every Indian government exam (SSC, UPSC, Banking, Railway, Defence, Police, State PSC, State Govt Jobs, Teaching, Engineering, Judiciary, Medical and other central exams). Font: Poppins. Hindi and English on every page and every question.

It is a plain static site: HTML, CSS and JavaScript. No build step, no server, no database. Attempts are saved in the visitor's browser (localStorage).

## What is on the site

| Page | What it does |
|---|---|
| `index.html` | Home: search, category tabs, popular exams, free tests, FAQ |
| `exams.html` | Directory of all 139 exams, with search and category filter |
| `exam-info.html?e=ssc-cgl` | One page per exam: overview, pattern, syllabus, mock tests, FAQs |
| `test-series.html` | Mock tests grouped exam by exam |
| `tests.html` | All tests with search and filters |
| `exam.html` / `result.html` | CBT-style test screen and result analysis with solutions |
| `quiz.html` | Free 10-question quizzes by subject, built from all test questions |
| `notes.html` | Short study notes (`data/notes.json`) |
| `attempts.html` | Saved attempts |
| `about`, `contact`, `privacy`, `terms`, `disclaimer` | Company pages (templates: review before going live) |

## Settings to change first

- `assets/js/config.js`: your site name and contact email.
- `data/exams.json` holds exam patterns and official website names. They follow commonly published patterns; check them against each year's notification and fix anything that has changed.

## Edit the exam catalogue

Exams, categories, patterns and syllabus topics live in `tools/exam_list.py` and `tools/exam_meta.py`. After editing run:

```
python tools/build_exams.py
```

This rewrites `data/exams.json` and `data/categories.json`. One line in `exam_list.py` is one exam.

## Add a mock test to an exam

1. Copy `data/tests/_template.json` to `data/tests/<test-id>.json` (file name = `id`).
2. In `meta` set `cat`, `exam` and `examId` (the exam's id from `exam_list.py`, for example `ssc-cgl`). The test then appears on that exam's page and in its test series.
3. Run `python tools/build_index.py`.

Use `python tools/build_sitemap.py https://yourdomain.com` to create `sitemap.xml` and `robots.txt`.

## Publish on GitHub Pages (no domain needed yet)

1. Create a new **public** repository on GitHub, for example `gs-mock-test`.
2. Upload everything from this folder to the repository root (`index.html` must be at the top level).
   On github.com: *Add file > Upload files*, drag the folder contents in, *Commit changes*.
3. Open *Settings > Pages*. Under *Build and deployment* choose *Deploy from a branch*, branch `main`, folder `/ (root)`, then *Save*.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/gs-mock-test/`.

All links in the site are relative, so it works on that address and later on your own domain without changes.

## Connect your domain later

1. In the repository root add a file named `CNAME` containing only your domain, for example `gsmocktest.com`
   (or set it in *Settings > Pages > Custom domain*).
2. At your domain registrar add DNS records:
   - `A` records for the root domain: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` pointing to `YOUR-USERNAME.github.io`
3. When GitHub finishes checking DNS, tick *Enforce HTTPS* in *Settings > Pages*.

## Test file fields (reference)

Useful fields in a test file:

| Field | Meaning |
|---|---|
| `meta.cat` | Category id from `data/categories.json` (ssc, upsc, banking, railway, police, state, teaching, other) |
| `meta.type` | `full`, `sectional` or `practice` |
| `duration` | Total minutes |
| `sectionwise` | `true` gives each section its own `minutes` timer and locks a section after it ends (banking, police style) |
| `marking` | `correct` marks and `wrong` negative marks. A section can have its own `marking` too |

Edit `data/categories.json` to change exam groups. Sample tests in this repo are original practice questions.

## Run locally

Browsers block `fetch` on `file://`, so serve the folder:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Folder map

```
index.html        home
tests.html        all tests with search and filters
exam.html         instructions and the timed test
result.html       score, section analysis, solutions
attempts.html     saved attempts
assets/           css and js
data/             categories.json, index.json, tests/*.json
tools/            build_index.py
```

## Good to know

- Results are stored per browser. A leaderboard or login needs a backend (Firebase or Supabase can be added later).
- Test files are public JSON, so answers can be read by anyone who opens the file. This suits practice tests.
- Not affiliated with any government body or exam conducting authority.
