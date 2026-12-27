# Sayak Pari – Portfolio

Personal portfolio website of **Sayak Pari**, Software Developer (MERN Stack & AI).

**Live site:** https://sayakpari.github.io/Potfolio/

![Screenshot of the portfolio home section](assets/images/screenshot.png)

## Features

**For visitors and recruiters**

- One page: Home, Looking for, About, Journey, Resume and Skills, Education, Projects, Blogs, Contact
- **60-second summary**: highlights, top projects, key skills and location in one dialog, with
  buttons to download the resume, copy the email, save the contact card, show a QR code and open LinkedIn
  (open it with the hero button or by pressing `?`)
- **Command menu**: `Ctrl K` (or `⌘ K` on a Mac) or `/` to jump to any section or action
- **Quick answers**: the "Ask about me" button answers common questions (projects, availability,
  tech stack, contact) from the page's own data. It is keyword matching, not AI.
- Projects with filters (All / MERN / AI / Python), "Read more" details, architecture flow and a short case study
- Skills grouped by area, with where each one was used
- Download the resume (PDF), save the contact card (vCard), copy the email with one click
- QR code to open the site on a phone, Share button (native share on phones, copy link elsewhere)
- Live GitHub line: number of public repositories and the last push (hidden if it is older than 30 days
  or if GitHub does not answer)
- Machine-readable resume at [`resume.json`](resume.json) ([JSON Resume](https://jsonresume.org) format)
- Prints as a clean white resume-style page (all project details open, links written out)

**Under the hood**

- All content lives in one file: [`assets/data/site-data.js`](assets/data/site-data.js).
  Anything left empty is hidden on the page and appears as soon as it is filled in
  (screenshots, live demo links, certifications, recommendations, contact form, analytics…)
- Works on GitHub Pages **and** by double-clicking `index.html` (no build step, no server needed)
- Accessible: keyboard friendly dialogs (focus stays inside, `Esc` closes), visible focus,
  44px tap targets, alt text, respects "reduce motion"
- Responsive from 320px phones to large screens, no sideways scrolling
- SEO: title and description, canonical URL, Open Graph / Twitter card, JSON-LD `Person`,
  `robots.txt`, `sitemap.xml`, custom `404.html`
- Lighthouse (mobile): 90 Performance · 100 Accessibility · 100 Best practices · 100 SEO

## Tech stack

- HTML5, CSS3 ([Clark](https://colorlib.com) template by Colorlib, built on Bootstrap 4)
- Vanilla JavaScript plus the template's jQuery 3.8, Owl Carousel, Waypoints, jQuery Easing, Scrollax
- Google Fonts (Poppins), Icomoon and Open Iconic icon fonts
- Node.js only for the helper script `tools/generate.js` (not needed to view the site)
- GitHub Actions + GitHub Pages for deployment

## Folder structure

```
.
├── index.html                 # the page (static parts + empty boxes filled from site-data.js)
├── 404.html                   # "Page not found" page
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── resume.json                # made by tools/generate.js, do not edit by hand
├── README.md
├── HOW-TO-UPDATE.md           # step-by-step guide for changing content
├── .gitignore
├── .github/workflows/
│   └── static.yml             # deploys the site to GitHub Pages
├── tools/
│   └── generate.js            # makes resume.json, the vCard and the QR code from site-data.js
└── assets/
    ├── data/
    │   └── site-data.js       # ALL the content: edit this file to update the site
    ├── css/
    │   ├── style.css          # template styles
    │   ├── custom.css         # my own styles
    │   └── print.css          # how the page looks when printed
    ├── js/
    │   ├── render-content.js  # builds the sections from site-data.js
    │   ├── main.js            # template behaviour (menu, carousel, fade-ins)
    │   └── features.js        # typing, dialogs, command menu, quick answers, filters, GitHub line…
    ├── images/
    │   ├── logo.svg, og-image.jpg, portfolio-qr.svg/.png
    │   ├── profile-hero.*, profile-about.*, github-banner-bg.*   (WebP + fallback)
    │   ├── screenshot.png     # for this README only (not published)
    │   └── projects/          # project screenshots go here
    ├── docs/
    │   ├── sayak-pari-resume.pdf
    │   └── sayak-pari.vcf     # contact card, made by tools/generate.js
    └── vendor/                # third-party libraries (unchanged)
```

## Run locally

No build step is needed.

- Double-click `index.html`, or
- serve the folder (closer to GitHub Pages): `npx serve .` and open the address it prints.

After changing `assets/data/site-data.js`, run `node tools/generate.js` to refresh `resume.json`,
the contact card and the QR code. See [HOW-TO-UPDATE.md](HOW-TO-UPDATE.md) for every kind of change.

## Deployment

Every push to `main` runs `.github/workflows/static.yml` (GitHub Actions). It copies only the
website files (`index.html`, `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `resume.json`,
`assets/`) and publishes them to GitHub Pages. Progress is shown in the repository's **Actions** tab.

## Credits

- Template: **Clark** by [Colorlib](https://colorlib.com), licensed under
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The footer credit is kept as the licence requires.
- Libraries: Bootstrap, jQuery, Owl Carousel, Waypoints, Scrollax, Icomoon, Open Iconic.
- QR code made with [node-qrcode](https://github.com/soldair/node-qrcode).

## Author

**Sayak Pari**

- LinkedIn: https://www.linkedin.com/in/sayakpari
- GitHub: https://github.com/sayakpari
- Medium: https://medium.com/@sayakpari
- Email: sayakpari@gmail.com
