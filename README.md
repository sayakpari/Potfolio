# Sayak Pari – Portfolio

Personal portfolio website of **Sayak Pari**, Software Developer (MERN Stack & AI).

**Live site:** https://sayakpari.github.io/Potfolio/

![Screenshot of the portfolio home section](assets/images/screenshot.png)

## Features

- One-page layout: Home, About, Resume, Skills, Projects, Blogs, Contact
- Typing animation for job titles in the hero section
- Resume (PDF) download, project cards with status and tech stack, blog card
- Responsive on phones, tablets and desktops (no sideways scrolling)
- Social preview card (Open Graph / Twitter), JSON-LD `Person` data, `robots.txt` and `sitemap.xml`
- Custom 404 page in the same style

## Tech stack

- HTML5, CSS3 ([Clark](https://colorlib.com) template by Colorlib, built on Bootstrap 4)
- JavaScript with jQuery 3.8, Owl Carousel, Waypoints, jQuery Easing, Scrollax, AOS
- Google Fonts (Poppins), Icomoon and Open Iconic icon fonts
- GitHub Actions + GitHub Pages for deployment

## Folder structure

```
.
├── index.html              # the whole site (one page)
├── 404.html                # "Page not found" page
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
├── .gitignore
├── .github/workflows/
│   └── static.yml          # deploys the site to GitHub Pages
└── assets/
    ├── css/
    │   ├── style.css       # template styles
    │   └── custom.css      # my own styles
    ├── js/
    │   ├── main.js         # template behaviour (menu, scrolling, carousel, fade-ins)
    │   └── typing-animation.js
    ├── images/             # photos (WebP + JPG/PNG fallback), blog cover, social preview
    ├── docs/
    │   └── sayak-pari-resume.pdf
    └── vendor/             # third-party libraries
        ├── css/
        ├── js/
        └── fonts/
```

## Run locally

No build step is needed.

- Open `index.html` in a browser, or
- serve the folder: `npx serve .` and open the address it prints.

## Deployment

Every push to `main` runs `.github/workflows/static.yml` (GitHub Actions). It copies only the
website files (`index.html`, `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `assets/`)
and publishes them to GitHub Pages. Progress is shown in the repository's **Actions** tab.

## What I improved

- **Refactor:** organised everything under `assets/` (css, js, images, docs, vendor), clear file
  names, moved inline CSS/JS into files, removed unused files and five unused libraries
- **Bug fixes:** removed the repeated "already declared" console error from the typing animation,
  fixed sideways scrolling on phones, the phone menu now closes after a link is tapped,
  replaced an unreliable external placeholder blog image with a local one
- **Performance:** photos compressed to WebP with JPG/PNG fallbacks (about 2.8 MB less to download),
  deferred scripts, only the font weights in use, jQuery upgraded to 3.8
- **Accessibility:** alt text for photos, decorative titles hidden from screen readers
- **SEO:** page title and description, canonical URL, social preview image, structured data,
  sitemap and robots.txt

## Credits

- Template: **Clark** by [Colorlib](https://colorlib.com), licensed under
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The footer credit is kept as the licence requires.
- Libraries: Bootstrap, jQuery, Owl Carousel, Waypoints, AOS, Scrollax, Icomoon, Open Iconic.

## Author

**Sayak Pari**

- LinkedIn: https://www.linkedin.com/in/sayakpari
- GitHub: https://github.com/sayakpari
- Medium: https://medium.com/@sayakpari
- Email: sayakpari@gmail.com
