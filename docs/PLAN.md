# Prompt Library upgrade: news, eBook, finder, RAG, OpenMausBot

## Status (29 December 2026)

| Part | State |
|---|---|
| PR 1: news and eBook | Merged |
| A Data, B Finder, C Design | Built, in PR 2 |
| D Dify knowledge files | Built, in PR 2. **To do: upload to Dify** with `docs/dify/SETUP.md`, then run its 15 test questions |
| E OpenMausBot guide | Built, in PR 2. Free OpenRouter keys do plug in directly, according to its docs. Not tested with a live key |
| F Admin prompts, fill-in boxes, safe use page, saved prompts, WhatsApp share | Built, in PR 2 |

Changed from the plan below: 182 prompts (167 existing + 15 school admin). Prompt ids carry their language (`bm-mpt4-01`); old `#mpt4-01` links still work. Google AI Studio is left out of the free API table because its limits page could not be read. Impeccable's design rules were applied by hand, since its audit tool needs a separate download.

The sections below are the original plan.

## Context

Teachers struggle to find prompts: 165 or so prompts sit in 3 pages with 3 separate searches, below a big hero. The look is generic AI style (purple gradient hero, emoji headings, identical icon cards). The new BM eBook is in `docs/` but nothing links to it. Google's student offer is not mentioned, and reportedly closes **31 Dec 2026**.

Decisions made: news + eBook ship first; one finder for all languages; Dify files generated here, uploaded by you.

Found while exploring:
- BM filter bug: cards 5-12 get category `umum2`/`umum3`, which no filter button shows (`src/malay.html`, bottom script). Infographic cards are tagged `kbat`.
- English search ignores the prompt text itself, only title/tags/description (`src/script.js`, `setupSearch`).
- English data is `src/prompts-data.js`; BM and ZH are hardcoded HTML.

## PR 1: news + eBook (urgent, small)

Files: `src/index.html`, `src/malay.html`, `src/chinese.html`, `src/styles.css`, `docs/README.md`, new `docs/PLAN.md` (this plan, item 7).

1. **eBook banner** directly under the hero on all 3 pages: real cover (page 1 of the PDF rendered to `assets/`), title "AI dalam Pengurusan Sekolah: Panduan Praktikal", 62 pages, Bahasa Melayu, Kolej Universiti Selatan 2026, e-ISBN 978-983-2453-93-2, button "Muat turun percuma (PDF, 8.4 MB)" with `download`. The English eBook is a second link beside it.
2. **Gemini news block**, dated, EN/BM/ZH:

| Who | What the page says | Source |
|---|---|---|
| University students | Google AI Plus free 12 months, claim by 31 Dec 2026, then RM23.99/month unless cancelled. Personal Google account, SheerID check, payment method needed. | Google blog; Malaysia is not on its excluded list |
| School teachers | Gemini for Education enabled by KPM; ask school admin about DELIMa access. No special teacher price found. | Google blog Malaysia |
| Teachers and lecturers | Google AI Educator Series, free self-paced training | Google blog Malaysia |
| Public universities | Gemini for Education at all 20 | Google blog |
| Everyone else | AI Plus RM23.99, AI Pro RM97.99 per month | Google price page for Malaysia |

The student offer hides itself after 31 Dec (Malaysia time). A discounted AI Pro student price was reported by news sites but Google does not publish the ringgit figure, so the page leaves it out. All checked 29 Dec 2026.

## PR 2: redesign, finder, RAG, OpenMausBot

One working branch, so this starts after PR 1 merges.

### A. Data (base for everything else)
- One-off script extracts the BM and ZH cards into `src/prompts-data-bm.js` and `src/prompts-data-zh.js` (names already planned in `docs/SETUP.md`), same shape as `prompts-data.js`.
- Every prompt gets a stable `id`, `lang`, `task` and `level`. Existing `mpt4-01` style ids stay.
- Check: card count and prompt text identical before and after, per language.

### B. Finder (item 2)
- Index opens with the search box, not a hero. Below it, 8 or fewer teacher tasks: Plan a lesson, Make questions, Mark and give feedback, Write to parents, Support special needs, Manage class, School admin, Make visuals.
- Filters: language, level (primary, secondary, IGCSE), exam (UASA, MPT4, SPM). They combine, and live in the URL so a filtered view can be shared.
- Search covers full prompt text, with a small EN/BM/ZH synonym list (RPH = lesson plan = 教案).
- Result rows are compact: title, one-line use, language, Copy. Opening one shows the full prompt.
- Each prompt has its own link (`index.html#p=<id>`), which the RAG also uses.
- `malay.html` and `chinese.html` become thin pages: same finder, language preset, translated interface. Old URLs and `#mpt4-01` anchors keep working.
- Reuse from `script.js`: `copyPrompt`, `viewFullPrompt`, `escapeHtml`, `debounce`. Delete the duplicated inline scripts in the BM/ZH pages.

### C. Design (item 1)
- Impeccable is not installed and its download hosts are blocked here. I ask to allow them once, read the skill before use, then run its audit. If declined, I apply the rules below by hand.
- Remove: purple gradients, emoji headings, icon-card grids, hover lift, pill overload, stat counters, "Built with love" copy.
- Direction: exercise-book feel. Off-white paper, ink text, one deep green accent, red only for marking. System fonts with proper 中文 fallback, so it stays fast on rural connections. Left-aligned, dense lists.
- Applies to all pages through `src/styles.css`, including references, skills and chatbot guides. Keyboard focus, AA contrast, 44px touch targets.

### D. Dify RAG (item 5)
- `scripts/build-dify-kb.mjs` reads the 3 data files and writes `docs/dify/kb-en.md`, `kb-bm.md`, `kb-zh.md`: one chunk per prompt with title, synonyms, task, level, language, full text and direct link.
- `docs/dify/resources.md`: eBooks, guides, news, links.
- `docs/dify/SETUP.md`: chunk delimiter, hybrid search, top-k, new system prompt (answer in the teacher's language, give 3 or fewer matches with links, never invent a prompt), opening questions, 15 test questions with expected ids.
- Site: a visible "Ask the assistant" button beside search, instead of only the corner bubble.
- **You:** upload the files and paste the prompt in Dify. The live bot does not change until then.

### E. OpenMausBot guide (item 6)
- New `src/openmausbot-guide.html` + `-malay` + `-chinese`, same layout as `chatbot-guide*.html`, linked in the menu.
- Content: what it is (open-source, local-first team of AI bots in a chat app), install, connect a free model, 3 school examples (RPH drafter, minutes writer, quiz maker), troubleshooting.
- Free API table: OpenRouter `:free`, Google AI Studio, Groq, NVIDIA Build (already used in our chatbot guide), Ollama for offline. Columns: card needed, limits with date checked, data used for training or not.
- Safety box: it runs agents that can act on the computer, so use a non-school-records machine, no pupil names or IC numbers, keep keys private.
- **Open point:** search results say it drives Claude, Codex and Grok CLIs plus custom engines. Whether a free API key plugs in directly is not confirmed. I need `github.com` and `www.openmausbot.com` allowed, or the README pasted, and will test the steps before writing them. If free keys do not work, the page says so and points to the Dify + NVIDIA guide.

### F. Extras for educators (item 8), in priority order
1. **School admin prompts**, BM first: minit mesyuarat, laporan aktiviti (OPR), surat rasmi, takwim, kertas kerja. Pairs with the new eBook, fills a real gap.
2. **Fill-in boxes** for `[Subject]`, `[Topic]` fields, then copy the finished prompt.
3. **Safe use page**: PDPA, pupil data, checking AI output, declaring AI use.
4. **Save favourites** (browser storage) and **share to WhatsApp**.

Not now: accounts, ratings, a backend.

## Verification

- Playwright on a local server, phone and desktop: search "RPH", "karangan", "教案"; combine filters; copy; open a direct link; old BM/ZH anchors; eBook download; no console errors.
- Script asserts prompt counts and text match the pre-change pages, ids are unique, and every link in the KB files resolves to a prompt.
- Date check tested on both sides of 31 Dec, Malaysia time.
- Screenshots of every page before and after. Hero count replaced by the real computed total.
- After you upload to Dify: run the 15 test questions.

## What I need from you

1. Merge PR 1 before 31 Dec.
2. Approve the network requests when they appear (Google pages, Impeccable, OpenMausBot, API providers).
3. Upload the Dify files after PR 2.
