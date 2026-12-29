# How to update the portfolio

This guide is for changing the content of the site without touching the page code.

**The golden rule:** almost everything you see on the site comes from one file:

```
assets/data/site-data.js
```

- Open it in VS Code (or any text editor), change the text between the quotes `"..."`, save.
- An empty value `""` or an empty list `[]` **hides** that feature on the site. Fill it in and it appears.
- Never put made-up data in it. If something is not real yet, leave it empty.

After **every** change to `site-data.js`, run this once in a terminal opened in the project folder:

```
node tools/generate.js
```

It rebuilds `resume.json`, the contact card (`assets/docs/sayak-pari.vcf`) and the QR code from your data.
(You need [Node.js](https://nodejs.org) installed. The first run may take a few seconds because it downloads the QR code tool.)

---

## Contents

1. [Preview your changes](#1-preview-your-changes)
2. [Projects](#2-projects): add one, add a screenshot, add live/demo links, mark as Completed
3. [Skills](#3-skills): add a skill, add or remove the "Learning" tag
4. [Blogs](#4-blogs): Medium or LinkedIn articles
5. [Certifications and recommendations](#5-certifications-and-recommendations)
6. [GitHub graph and coding profile](#6-github-graph-and-coding-profile)
7. [Contact form (Formspree)](#7-contact-form-formspree)
8. [Google Analytics](#8-google-analytics)
9. [Replace the resume PDF](#9-replace-the-resume-pdf)
10. [Replace a photo](#10-replace-a-photo)
11. [Change the site address (repo rename or custom domain)](#11-change-the-site-address)
12. [Publish: commit and push](#12-publish-commit-and-push)
13. [Fixing "Content failed to load"](#13-fixing-content-failed-to-load)

---

## 1. Preview your changes

**Quickest:** double-click `index.html`. The site opens in your browser.

**Closest to the real site:** in a terminal in the project folder run

```
npx serve .
```

and open the address it prints (usually http://localhost:3000). In VS Code, the "Live Server"
extension works too (right-click `index.html` → *Open with Live Server*).

After editing, press **Ctrl + F5** in the browser to reload without the old cached files.

---

## 2. Projects

Projects are in the `projects: [ ... ]` list. Each project is one `{ ... }` block, separated by commas.

### Add a new project

Copy this block, paste it inside `projects: [ ... ]` (after the last `}`, add a comma first), and fill it in:

```js
{
  title: "My New Project", status: "In Progress", tags: ["mern"],
  tech: ["React", "Node.js", "Express", "MongoDB"],
  summary: "One sentence that says what it does and for whom.",
  points: [
    "What a user can do with it",
    "Something technical you are proud of",
    "How it is tested or deployed"
  ],
  caseStudy: {
    problem: "What problem it solves.",
    challenge: "The hardest part.",
    learned: "What you learned."
  },
  architecture: ["React", "Express API", "MongoDB"],
  screenshot: "", live: "", github: "", demoVideo: "",
  note: ""
}
```

- `status`: write `"Completed"` or `"In Progress"` (shown in yellow on the card).
- `tags`: decides which filter button shows the project. Use `"mern"` and/or `"ai"`.
  A new tag such as `"python"` creates a new filter button automatically (shown as "PYTHON").
  A filter button with no projects is hidden.
- The order in the list is the order on the page. The **first three** also appear in the 60-second summary.

### Add a screenshot

1. Take a screenshot of the project, ideally **1600 × 1000 px** (16:10). Wider shots are cropped to 16:10.
2. Save it as a `.jpg` or `.webp` under 200 KB (https://squoosh.app makes this easy) in
   `assets/images/projects/`, for example `assets/images/projects/jobtrack.jpg`.
3. In the project's block:

```js
screenshot: "assets/images/projects/jobtrack.jpg",
```

### Add a live demo, source code or demo video

```js
live: "https://jobtrack.vercel.app",                  // shows a "Live demo ↗" button
github: "https://github.com/sayakpari/JobTrack",      // shows a "GitHub →" button
demoVideo: "https://www.youtube.com/watch?v=XXXXXXXXXXX",  // shows a "Watch demo ▶" button
```

Each button only appears when its link is filled in. If a project is now public, also clear the
`note` (for example `note: ""` instead of `"Source code coming soon."`).

### Mark a project as Completed

```js
title: "AI Invoice Management", status: "Completed", ...
```

Also update the matching texts elsewhere in the file if they mention it:
`journey` (the "Now" item), `currentlyLearning`, and `profile.highlights`
(for example "3 completed full-stack projects"). Then run `node tools/generate.js`.

---

## 3. Skills

Skills are in the `skillGroups: [ ... ]` list. Each group is one row on the site: the group name
on the left, its skills as chips on the right.

```js
{ group: "Frontend", items: [
  {name:"React"}, {name:"Vite"}, {name:"HTML/CSS"}, {name:"Tailwind"}, {name:"Bootstrap"} ] },
```

### Add a skill

Put `{name:"..."}` in the right group's `items`, with a comma between items. Example, adding Redux to Frontend:

```js
{ group: "Frontend", items: [
  {name:"React"}, {name:"Redux"}, {name:"Vite"}, {name:"HTML/CSS"}, {name:"Tailwind"}, {name:"Bootstrap"} ] },
```

Chips appear in the order you write them, so put your strongest skills first.

### Add or remove the "Learning" tag

`learning:true` shows a small yellow **Learning** tag inside the chip (for things you are still learning):

```js
{name:"Python", learning:true}     // shows "Python  LEARNING"
{name:"Python"}                    // tag removed: you are confident with it now
```

The "Learning = currently learning" legend under the card appears only while at least one skill has the tag.

### Add a new group

Copy a whole `{ group: "...", items: [ ... ] },` line, change the name and the items. Keep it to 4 or 5
groups so the card stays short.

The grey **Fundamentals** line under the skills comes from `fundamentals: [ ... ]`.

After changing skills, run `node tools/generate.js` (the skills also go into `resume.json`).

---

## 4. Blogs

Blogs are in `blogs: [ ... ]`. Newest first. Example for a **Medium** article:

```js
{
  date: "April 2026", platform: "Medium", topics: ["AI", "Transformers"],
  title: "Attention, Explained With a Spreadsheet",
  summary: "One or two sentences about what the reader will learn.",
  url: "https://medium.com/@sayakpari/your-article-link"
}
```

For a **LinkedIn** newsletter article, use `platform: "LinkedIn"` and the article's link.

The two buttons under the blogs use `profile.links.medium` and `profile.links.newsletter`.
To get the exact newsletter link: open your newsletter on LinkedIn, copy the address from the
browser bar and paste it into `newsletter: "..."`.

---

## 5. Certifications and recommendations

This section stays hidden until at least one is filled in. **Only add real ones.**

```js
certifications: [
  { name: "Java (Basic)", issuer: "HackerRank", year: "2026", url: "https://www.hackerrank.com/certificates/xxxx" }
],
recommendations: [
  { quote: "Sayak delivered...", name: "Full Name", role: "Team Lead, Company", url: "https://www.linkedin.com/in/their-profile" }
],
```

`url` is optional (leave `""`). For a recommendation, ask the person first and copy their words exactly,
ideally from a LinkedIn recommendation so recruiters can check it.

---

## 6. GitHub graph and coding profile

The "Activity" section is hidden until one of these is turned on.

**GitHub contribution graph:** switch it on once your GitHub shows regular activity
(an empty graph hurts more than it helps):

```js
showGithubGraph: true,
```

If the graph service is down, the card hides itself.

**Coding profile** (LeetCode, GeeksforGeeks, HackerRank...):

```js
links: {
  ...
  codingProfile: "https://leetcode.com/u/your-username/"
},
codingSolved: "150+"
```

This shows a card with the big yellow number, "problems solved in Java" and a button to your profile.
Update the number now and then. It must be true.

---

## 7. Contact form (Formspree)

Right now the Contact section shows the "Have a Question? Click Here" Google Form button.
You can add a real form that sends messages straight to your email, for free:

1. Go to https://formspree.io and sign up (the free plan has a monthly message limit, plenty for a portfolio).
2. Click **+ New Form**, name it "Portfolio", and choose your email `sayakpari@gmail.com`.
3. Formspree shows an endpoint like `https://formspree.io/f/xyzabcd`. Copy only the last part: `xyzabcd`.
4. In `site-data.js`:

```js
formspreeId: "xyzabcd",
```

5. Preview the site, send yourself a test message, and **confirm your email** when Formspree asks
   (the first message triggers a confirmation email).

To remove the form again, set `formspreeId: ""`.

---

## 8. Google Analytics

1. Go to https://analytics.google.com → **Admin** → **Create** → **Property**. Name it "Portfolio".
2. Choose **Web**, enter `https://sayakpari.github.io/Potfolio/`, and create the stream.
3. Copy the **Measurement ID**. It looks like `G-AB12CD34EF`.
4. In `site-data.js`:

```js
googleAnalyticsId: "G-AB12CD34EF",
```

Visits show up under **Reports → Realtime** within a minute after you push and open the site.
Leave it empty (`""`) to load no analytics at all.

---

## 9. Replace the resume PDF

1. Export your new resume as PDF.
2. Name it exactly `sayak-pari-resume.pdf` and copy it over the old one in `assets/docs/`.
3. That's it: every "Download Resume" button already points to this file.

If you want a different file name, change `resume.file` in `site-data.js`.
`resume.downloadName` is the name the file gets on the visitor's computer.

Before you upload: check that the PDF has no blanks such as "CGPA: ____", and that you are happy with
your phone number being public (anyone can download the PDF).

---

## 10. Replace a photo

The site uses each photo twice: a `.webp` (small, modern) and a `.png`/`.jpg` fallback **with the same name**.

1. Make the new photo, for example `profile-hero.png`.
2. Make a `.webp` copy with the same name (https://squoosh.app → WebP, quality 75): `profile-hero.webp`.
3. Copy **both** into `assets/images/`, replacing the old ones.
4. Keep each file under 200 KB.

If you use new names, update `heroImage` / `aboutImage` in `site-data.js`.
Both files must exist, or the photo will not show.

---

## 11. Change the site address

Do this if you rename the repository (for example `Potfolio` → `portfolio`), move to
`https://sayakpari.github.io/`, or buy a custom domain (for example `sayakpari.dev`).

### a) Rename the repository (optional)

GitHub → the repository → **Settings** → **General** → *Repository name* → **Rename**.
The new address becomes `https://sayakpari.github.io/NEW-NAME/`.

### b) Custom domain (optional)

1. Buy the domain (Namecheap, GoDaddy, Cloudflare...).
2. GitHub → repository → **Settings** → **Pages** → *Custom domain* → type `sayakpari.dev` → **Save**.
3. At your domain seller, open **DNS** settings and add:
   - four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - one **CNAME** record for `www` pointing to `sayakpari.github.io`
4. Wait until GitHub shows "DNS check successful" (minutes to a few hours).
5. Tick **Enforce HTTPS** in the same Pages settings.

### c) Update the address in the files (always)

Replace the old address with the new one in:

| File | What to change |
| --- | --- |
| `assets/data/site-data.js` | `site.url` |
| `index.html` | the "SITE URLS" block at the top (canonical, og:url, og:image, twitter:image, JSON-LD `url` and `image`) and the QR dialog text `sayakpari.github.io/Potfolio` |
| `robots.txt` | the `Sitemap:` line |
| `sitemap.xml` | `<loc>` |
| `404.html` | the two `/Potfolio/` links (use `/` for a custom domain or `sayakpari.github.io`) |

Tip: in VS Code press **Ctrl + Shift + H**, search `sayakpari.github.io/Potfolio`, replace all.

### d) Then ALWAYS run

```
node tools/generate.js
```

This remakes the QR code and the contact card with the new address. It also warns you if
`index.html`, `robots.txt` or `sitemap.xml` still contain an old address.

---

## 12. Publish: commit and push

In a terminal in the project folder:

```
git add .
git commit -m "content: add AI Invoice Management live demo"
git push
```

Then open the repository on GitHub → **Actions** tab. Wait for the green tick (about a minute),
open the site and press **Ctrl + F5**.

---

## 13. Fixing "Content failed to load"

If the Projects section says **"Content failed to load: check assets/data/site-data.js"**,
the data file has a typing mistake. The usual causes:

- a missing comma between two `{ ... }` blocks or two `"..."` items
- a missing closing quote `"` or bracket `]` / `}`
- a quote inside a text: write `"I'm"` (fine) but **not** `"He said "hi""`; use `'hi'` inside instead

To find it, run:

```
node tools/generate.js
```

It prints the line number of the mistake and shows that line. Fix it, save, and reload the page.
You can also open the browser's console (**F12** → *Console*): it shows the same error with its line number.
