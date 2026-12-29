# TCL instructions for Claude

This is the KQM Theorycrafting Library, a Docusaurus site about Genshin Impact mechanics. The main repo is `KQM-git/TCL` (branch `master`). Contributors work on their own forks and open pull requests to it.

**When in doubt, ask the user.** Examples: two sources disagree and neither is clearly right, a ticket's result is disputed or unfinished, or it isn't clear which page something belongs on. If the user only asks a question, such as where a ticket should go, answer it without editing anything.

## Branches and pull requests

* Make one branch on the user's fork for each PR, and keep each PR to one topic (one ticket or one character). Never commit directly to `master`.
* Start each branch from KQM's current `master`, not the fork's, so the PR contains only its own commits:

  ```
  git fetch https://github.com/KQM-git/TCL master:refs/kqm/master
  git switch --no-track -c claude/<topic> refs/kqm/master
  ```

* Push the branch to the fork. Only open or merge PRs when the user asks. When merging, use **rebase merge**.
* You may not have permission to open PRs on `KQM-git/TCL`. If so, give the user a pre-filled link and let them submit it. URL-encode the title and body, including parentheses:

  `https://github.com/KQM-git/TCL/compare/master...<fork owner>:TCL:<branch>?quick_pull=1&title=<title>&body=<body>`

* PR descriptions should be short: what was added, the sources, and anything that still needs in-game testing. Don't put links to Claude sessions in commits, PRs or comments.
* Don't force-push or delete branches without the user's approval. Many users here are not git experts, so explain git steps plainly.

## Where things go

Every page has a matching evidence vault page:

| | Front page | Evidence vault |
| :-- | :-- | :-- |
| Contains | Tables and short summaries | Full submissions |
| Characters | `docs/characters/<element>/<name>.md` | `docs/evidence/characters/<element>/<name>.md` |
| Mechanics | `docs/combat-mechanics/`, `docs/general-mechanics/` | Same path under `docs/evidence/` |
| Equipment | `docs/equipment/` | `docs/evidence/equipment/` |

Some file names differ slightly (`tech/plunge-tech.md` and `tech/plunge.md`). The card at the bottom of a front page links to its evidence page.

* `src/data/frames/<Name>.json`: frame data. Templates are in the same folder.
* `src/data/characters/<Name>.json`: talent text and values. Read from it, but don't edit it by hand.
* `docs/characters/_template.md` and `docs/evidence/characters/_template.md`: templates for new pages.

## Adding a ticket

The user gives you a ticket link (`https://tickets.deeznuts.moe/transcripts/<slug>`). Use it to add the finding to the relevant evidence vault page(s) and front page(s).

1. **Read the whole ticket.** The page's "Show evidence markdown" button generates an entry, which is a good starting point, but it can leave out messages, mislabel sections or include chat. Always compare it with the raw messages, which are JSON in the page's `__NEXT_DATA__` script tag, under `props.pageProps.transcript`. Authors often post corrections, extra tests or videos after the main write-up.
2. **Check what's already there.** Search both pages for the same finding, and for older ones that it updates or contradicts.
3. **Add the entry to the evidence vault**, under the heading that fits best, matching nearby entries:

   ```
   ### Title of the Finding

   **By:** @author  
   **Added:** <Version date="YYYY-MM-DD" />  
   **Last tested:** <VersionHl date="YYYY-MM-DD" />  
   [Discussion](https://tickets.deeznuts.moe/transcripts/slug)

   **Finding:**  
   ...

   **Evidence:**  
   ...

   **Significance:**  
   ...
   ```

   * `Added` is today's date for the user, not UTC. `Last tested` is when the testing was done, usually the date of the write-up or its latest test in the ticket.
   * Keep the two spaces at the ends of lines, since they make the line breaks. Adjust the heading level to fit the page.
4. **Add it to the front page** as a short summary: usually one bullet under **Notes** in the matching tab for characters, or a few bullets in the matching section for mechanics. Fill in or correct table cells the finding settles, such as Snapshot, and remove code comments it makes outdated. If it is a character's basic mechanics ticket, also remove the "findings not yet added" caution at the top of the page. If the finding has no natural place on a front page (many bugs don't), add it only to the evidence vault and tell the user.

### Keep the author's writing

Use the original writer's wording and formatting as much as possible. **Don't reword, shorten or "fix" their sentences**, including tone and grammar. Only change what is needed to keep all of the finding, evidence and significance. Fine to do:

* Move something the author sent later into the write-up, such as a YouTube link posted a few messages after it.
* Add missing Finding, Evidence or Significance labels.
* Turn bare URLs into links (`[YouTube](...)`), and fix formatting that Discord shows but the site doesn't, such as escaping `(`, `{` or `<`.

If the ticket is missing a section or can't be understood without rewording, ask the user. The front page summary is the only part you write yourself.

### Outdated findings

When a new finding contradicts or replaces an older one, move the old entry to the [Outdated Entries](docs/evidence/general-mechanics/outdated-entries.md) page (`docs/evidence/general-mechanics/outdated-entries.md`) instead of deleting or correcting it:

1. Put the new entry where the old one was on its evidence vault page.
2. Move the whole old entry, with its wording unchanged, to the Outdated Entries page under a matching section (such as `## Artifacts`). Add the section if it doesn't exist.
3. Directly under the old entry's heading, link to the new finding:

   ```
   :::info

   Superseded by [this finding](../equipment/artifacts#4pc-gambler-proc-mechanics)

   :::
   ```

4. Update the front page, and fix any links in `docs/` that pointed to the old entry. Don't edit past newsletters (`newsletter/`).

If the new finding only adds to the old one, keep both on the evidence vault page. If it's unclear whether the old one is really outdated, or only part of it is, ask the user.

## Filling in character data

For frames, gauges, ICD, particles, hitlag and similar data on existing characters, use [KQMsim](https://github.com/KQM-git/kqmsim) (branch `develop`), and double check with the [wiki](https://genshin-impact.fandom.com/wiki/Genshin_Impact_Wiki) when necessary: when KQMsim has no value, marks it as a guess, or looks inconsistent with the talent text.

* **KQMsim:** `internal/characters/<name>/`. `attack.go`, `charge.go`, `skill.go` and `burst.go` have frames, hitmarks, gauges, ICD and particles, and `config.yml` often links the frame sheet. ICD groups are in `pkg/core/attacks/`. `Durability: 25` is 1U. Frame counts are at 60 per second.
* **Comments matter:** `TODO`, "assumed" or "check" in KQMsim means the value is not confirmed. The absence of a comment is not proof either.
* **Frame sheets:** if a character has a KQM frame sheet, prefer its medians and use it as the `source` of `<Frames>`. Otherwise use KQMsim and link that. Never cite a sheet that doesn't contain the character.
* **Wiki:** each talent's page has gauge, ICD, poise damage and impulse type in its "Advanced Properties".
* **Datamined ability data** ([AnimeGameData2](https://gitlab.com/Dimbreath/AnimeGameData2)) can settle poise damage and impulse type. If it disagrees with the wiki, use the datamine and put the wiki's value in a code comment.

Conventions:

* Copy the layout of a finished page, such as `docs/characters/cryo/escoffier.md`.
* Damage is at talent level 9 (index 8 in KQMsim's talent arrays). MV/s = Talent 9% × 60 / frames.
* **Never guess.** KQMsim's snapshot behaviour is often an assumption, so don't present it as confirmed. Leave the Snapshot row out unless there is a ticket or another real source, and add a comment: `<!-- Snapshot is left out: KQMsim does not have it confirmed, needs in-game testing -->`. List everything that needs testing for the user.
* Before calling something untested, check the notes on the front page and the evidence vault. The answer may already be there.
* Leave existing notes and evidence alone when only filling in tables.

## Before you push

1. Run `npm i` if needed, then `npm run build`. It must succeed. Broken links and anchors are only warnings, so read the output for new ones.
2. `npm run build` can regenerate files such as `src/data/char_links.json`. Don't commit changes unrelated to your PR.
3. Look at the changed page (`npm run serve`, or `npm run start` while editing) and check that tables, line breaks and links look right.
4. For tickets, compare your entry with the raw messages once more, to confirm the wording is unchanged and nothing is missing.
5. Check that `git diff refs/kqm/master` shows only what you meant to change.

These pages are MDX, not plain Markdown: escape `{` and `<` in text, and escape parentheses in tables as `\(` and `\)`, as the existing pages do.

Tell the user what you checked, and what you couldn't (for example, images or videos you couldn't open).

## Network access in cloud sessions

If the site is blocked, ask the user to allow `tickets.deeznuts.moe`, `genshin-impact.fandom.com` and `docs.google.com` in their environment's settings.

* Google Sheets: `/export?format=csv` may redirect to a blocked host. Use `https://docs.google.com/spreadsheets/d/<id>/gviz/tq?tqx=out:csv&headers=0&gid=<gid>`.
* Wiki pages: `https://genshin-impact.fandom.com/api.php?action=parse&prop=wikitext&format=json&page=<Page_Name>` returns the source text.
