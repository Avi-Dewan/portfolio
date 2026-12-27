# Website decisions

## Content
- The site describes work and skills only, with no availability or future-plan statements.
- Page order: Home, Skills, Experience, Projects, Research, Education, About.
- Three projects: Montola School (detailed, with architecture), JLPTVerse, Conference Management System. Montola School and JLPTVerse were built solo.
- JLPTVerse links to its own domain, https://jlptverse.com (replaced jlptverse.pages.dev). The project link carries `?utm_source=portfolio` so JLPTVerse can count visits from here; the plain link in `index.html` has no tag, for search engines.
- Skills: a short main list, the rest under "Extras".
- Research is written in the past tense, with no claimed results or completion.
- Education lists university only.

## Design
- One scrolling page, one accent colour, collapsible menu on mobile.
- Plain HTML, CSS and JavaScript; content lives in `data/*.json`.

## Open
- [ ] Confirm the Montola School problem statement and architecture diagram against the code.
- [ ] Confirm the graph neural network line and the supervisor names in Research.
- [ ] Add CV download buttons once PDFs exist.
- [x] Redesign published to `main` on 26 December 2026.
