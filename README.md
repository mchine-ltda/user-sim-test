# User Sim Test — a Claude Code skill

Claude becomes a realistic target user of your website, web app, SaaS, mobile app or
developer tool, uses it end to end like that person would, and hands back a scored report.

```
/user-sim-test https://your-site.com
```

## What you get

A report in a fixed order, so runs can be compared over time:

1. **Score X.X / 10** + the persona's verdict (would they buy / book / sign up today?)
2. **Who I was** — the persona and the tasks attempted, pass/fail
3. **Positive points**
4. **Negative points**
5. **Good things** (small details worth keeping)
6. **Urgent attention needed** (broken, blocking, legal, trust-killing)
7. **Suggested changes** (prioritised, with effort)
8. **Suggested keepings**
9. **Final analysis**
10. **Evidence appendix** (category scores, measurements, status codes, journal)

## How a run works

| Step | What Claude does |
|---|---|
| 0 Intake | Asks only what it can't infer: target, persona, goal action, whether test data may be submitted |
| 1 Tools | Built-in browser → Claude in Chrome → Playwright; iOS Simulator for apps; Bash for CLIs |
| 2 First impression | 5-second test above the fold, as the persona |
| 3 Free browse | Scrolls everything, opens every modal and outbound link, keeps a journal |
| 4 Task runs | 3-5 real jobs for that persona (find proof, find who they are, book, sign up…) |
| 5 Breakage sweep | `probe.sh` (links, robots, sitemap, 404, headers), console, keyboard |
| 6 Mobile pass | 375×812: sticky CTA, goal widget visible, tap targets, overflow |
| 7 Quality checks | `page-audit.js`: a11y, performance, SEO/meta, trust, legal, consistency |
| 8 Score | Weighted rubric per product type, with caps for broken journeys/links |

It **never** completes real bookings, purchases, sign-ups or messages on a live product,
and it changes nothing — it reports, then offers to fix.

## Install

```bash
git clone https://github.com/mchine-ltda/user-sim-test.git
cd user-sim-test
./install.sh            # for every project (~/.claude/skills)
./install.sh --project  # only for the current project (./.claude/skills)
```

Needs: Claude Code with a browser tool (the desktop app's built-in browser, or Claude in
Chrome), `bash` and `curl`.

## Files

```
skills/user-sim-test/
  SKILL.md                     the procedure Claude follows
  references/personas.md       persona library (service, SaaS, shop, app, dev tool)
  references/checklists.md     what to check per product type
  references/rubric.md         category weights, score meanings, caps
  references/report-template.md  the exact report layout
  scripts/probe.sh             link/status/robots/sitemap/404/header sweep
  scripts/page-audit.js        in-page audit run through the browser's JS tool
```

## Tuning

- Change weights per product type in `references/rubric.md`.
- Add personas for your market in `references/personas.md`.
- Add checks to `references/checklists.md`; the SKILL picks the block by product type.

MIT licence.
