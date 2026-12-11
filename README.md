# INST 798/808 course website

A static site: no build step and no server code. Upload the whole folder to any web host (GitHub Pages, your UMD web space, Netlify) and open `index.html`. It also works when opened straight from your computer.

## What's where

```
index.html                  the page skeleton (rarely needs editing)
assets/
  site.css                  the design: colours, type, layout
  site.js                   the behaviour: the wall walk, notes, flips, posters, smiley
  favicon.svg               the smiley tab icon
  umd-seal-painted.webp     logo
  lived-data-collective.png footer logo
semesters/
  semesters.js              the list of semesters, and which one is current
  fall-2026/
    semester.js             ALL the text for Fall 2026
    posters/                that semester's poster images
```

Everything that changes from term to term lives in `semesters/<term>/`. The design files are shared, so every semester looks the same.

## Add a new semester

1. **Copy** `semesters/fall-2026/` and rename the copy, for example `semesters/spring-2027/`.
2. **Edit** `semesters/spring-2027/semester.js`: term, meeting time and room, the three phases, the weeks, and the showcase. Each field is labelled in the file.
3. **Posters:** delete the old images in `posters/`, add the new ones, and list them under `showcase.posters`. Each poster needs a `title`, `authors`, a one-line `summary`, an `image`, and a smaller `thumbnail` (the same image about 720 px tall is fine). Until there are posters, use `"posters": []`.
4. **List it** in `semesters/semesters.js`, newest first, and set `CURRENT_SEMESTER` to it:

   ```js
   window.SEMESTER_LIST = [
     { id: "spring-2027", label: "Spring 2027" },
     { id: "fall-2026",   label: "Fall 2026" }
   ];
   window.CURRENT_SEMESTER = "spring-2027";
   ```

The site opens on the current semester. Past ones stay available at `index.html?term=fall-2026`, and the footer links to them automatically once there is more than one.

## Weeks, in brief

```js
{ "week": 3, "date": "Sep 15", "phase": 1,
  "topic": "Knowing through Making",
  "question": "How does knowledge arise through making?",
  "milestone": "CP1: Initial RQ" }
```

- `phase` is 1, 2 or 3: which act of the semester the week belongs to.
- A no-class week is `{ "week": 7, "date": "Oct 13", "phase": 2, "noClass": "fall break" }`.
- A week can have a `link` in place of a `milestone`, which shows a "Book a slot →" link (Week 13 uses this).

## The highlighter

In `about`, `highlight` is the part of `lead` that gets the highlighter, for example `"people × interactive systems."`. It must match the words in `lead` exactly. Leave it out for no highlight.

## Changing the design

The colours sit at the top of `assets/site.css` in `:root`: `--t` (title note), `--y`, `--o`, `--k` (phases I, II, III) and `--lem` (tags, small notes and the highlighter). A change there carries across every semester.

## Good to know

- Text in `semester.js` sits inside double quotes. To use a double quote inside the text, write `\"`. Curly quotes and apostrophes (’ “ ”) are fine as they are.
- Visitors' smiley picks are kept in their own browser, separately for each semester. Nothing is collected.
