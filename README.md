# Personal academic website

Live at **https://tianlimin2.github.io** · built with [Astro](https://astro.build) · edited with [Pages CMS](https://pagescms.org) · deployed by GitHub Actions.

## ✏️ How to edit (no code needed)

1. Go to **https://app.pagescms.org** and sign in with GitHub.
2. Pick the repository **tianlimin2/tianlimin2.github.io**.
3. Use the sidebar:

| Section | What it controls |
| --- | --- |
| **Profile** | Name, position, photo, tagline, bio, status sticker, interests, links |
| **CV** | Education, positions, awards, talks, teaching, service, skills, languages |
| **Publications** | Your papers (BibTeX is generated automatically) |
| **Research** | Project pages with a case-study text and cover image |
| **Blog** | Posts (set *Draft* to hide one) |
| **Pages** | About, Now, Impressum, Privacy |

4. Press **Save**. The site updates in about **2 minutes**.

Images go to *Media → Images*; paper PDFs to *Media → Files (PDFs)*.

## 🛡️ What happens if something is wrong?

Every change is checked automatically before it goes live:

1. **Content validation** — e.g. a publication without `year`, or `year: twenty-twenty`
2. **Build** — every page is generated as plain HTML
3. **CV PDF + share images** — generated with a headless browser
4. **Smoke test + link check** — key pages load, no broken internal links

If any step fails, **nothing is deployed** — the live site keeps the last good version. GitHub emails you, and the *Actions* tab shows which file and field caused the problem.

## 📁 Where things live

```
src/content/
  profile.yaml        Profile
  cv.yaml             CV
  publications.yaml   Publications
  research/*.md       Research projects
  blog/*.md           Blog posts
  pages/*.md          About, Now, Impressum, Privacy
public/images/        Uploaded images
public/files/         Uploaded PDFs
.pages.yml            Pages CMS editor configuration
src/                  Design & templates (no need to touch)
```

## 🔗 Generated automatically

- `/cv.pdf` — A4 PDF of the CV page
- `/og/*.png` — share-preview images for every page
- `/rss.xml` — blog feed
- `/sitemap-index.xml` — for search engines
