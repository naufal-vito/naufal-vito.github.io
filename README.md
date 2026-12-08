# Portfolio site (Jekyll + GitHub Pages)

A free, fast, static personal site with **Home, Experience, Publications and Articles** pages.
You edit simple text files; GitHub turns them into a website. No database, no server, no cost.

> **Status of this starter:** the Liquid templates and YAML were syntax-checked, but the site was
> **not** build-tested with real Jekyll (the setup environment had no access to RubyGems).
> Do the local preview in Part B once, and check the pre-launch list in Part F, before you share the link.

---

## What is inside

```
portfolio-site/
├── _config.yml            ← site name, tagline, links, plugins   (edit first)
├── _data/                 ← your CONTENT lives here as simple lists
│   ├── experience.yml     ←   jobs / internships
│   ├── education.yml      ←   degrees
│   ├── publications.yml   ←   papers, talks, work in progress
│   ├── skills.yml         ←   skill chips on the home page
│   └── navigation.yml     ←   top menu
├── _posts/                ← published articles (Markdown), one file each
├── _drafts/               ← unpublished articles (preview locally only)
├── _layouts/              ← page templates (default, page, post)
├── _includes/             ← reusable pieces (head, header, footer, figure)
├── assets/
│   ├── css/style.css      ← all styling; colours/fonts are variables at the top
│   ├── js/main.js         ← mobile menu + optional math rendering
│   └── images/            ← photos, figures, favicon
├── index.html             ← Home
├── experience.html        ← Experience page (reads _data/)
├── publications.html      ← Publications page (reads _data/)
├── articles/index.html    ← Articles list
├── 404.html               ← "page not found"
├── Gemfile                ← only for local preview
└── .gitignore
```

**The idea:** content (`_data/`, `_posts/`) is separate from design (`_layouts/`, `assets/css`).
To add a job you edit one YAML block; the page rebuilds itself.

---

## Part A. Put it online (about 10 minutes, no software needed)

1. Create a free account at **github.com** if you don't have one. Note your username (say `naufal`).
2. Click **New repository**. Name it **exactly** `YOUR-USERNAME.github.io` (e.g. `naufal.github.io`). Set it to **Public**. Tick *Add a README* so the repo isn't empty.
3. Unzip this folder on your computer. In the new repo click **Add file → Upload files** and drag in **everything inside** the unzipped folder (not the folder itself). Commit.
   - Hidden files like `.gitignore` may not upload by drag-and-drop. That is fine for now; it only matters for local preview.
4. Open `_config.yml` in GitHub (pencil icon) and set `url: "https://YOUR-USERNAME.github.io"`. Fill in `email` / `linkedin` if you want them shown. Commit.
5. **Settings → Pages**: under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
6. Wait 1 to 2 minutes (see progress in the **Actions** tab), then open `https://YOUR-USERNAME.github.io`.

Every time you commit a change, GitHub rebuilds the site automatically.

Prefer the command line?
```bash
git init && git add . && git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

---

## Part B. Preview on your own computer (recommended, 15 minutes once)

Previewing lets you see changes instantly and catch mistakes **before** they are public.

1. Install **Ruby 3.x** (Windows: RubyInstaller with DevKit; macOS: `brew install ruby`; Linux: your package manager).
2. In the project folder run:
   ```bash
   bundle install
   bundle exec jekyll serve --livereload --drafts
   ```
3. Open **http://localhost:4000**. Saving a file refreshes the browser automatically.

Useful flags:

| Flag | What it does |
|------|--------------|
| `--livereload` | Auto-refreshes the browser when you save |
| `--drafts` | Also shows files from `_drafts/` |
| `--future` | Also shows posts dated in the future |
| `--incremental` | Faster rebuilds on big sites |

`_config.yml` is only read at startup. If you change it, stop the server (Ctrl+C) and start it again.

---

## Part C. Make it yours (checklist)

1. **`_config.yml`**: name, tagline, description, `url`, `email`, `linkedin`, `github`, `author_cite`.
2. **Photo**: put a square image (about 600x600 px, under 200 KB) at `assets/images/profile.jpg`, then in `index.html` change `profile-placeholder.svg` to `profile.jpg`.
3. **Home text**: edit the two paragraphs in `index.html`.
4. **`_data/experience.yml`**: fill the `TODO` entries. The SKK Migas entry has no bullets yet; add 2 to 3 real achievements (verb + what you did + a number if you honestly have one).
5. **`_data/publications.yml`**: list only work that really exists. Use `status: "In preparation"` for unsubmitted work; never invent a venue or DOI.
6. **`_data/skills.yml`**: keep it truthful and in the order a recruiter cares about.
7. **Delete the sample article** (`_posts/2026-12-08-how-to-write-an-article.md`) once you have written your own.
8. **Colours/fonts**: edit the variables at the top of `assets/css/style.css`.

---

## Part D. Write an article

1. Create `_posts/YYYY-MM-DD-your-title.md` (date first, words joined by hyphens).
2. Start with front matter, then write Markdown:

```markdown
---
title: "Reducing truck turnaround time with simulation"
subtitle: "A short case study"        # optional
tags: [logistics, simulation]          # optional
math: true                             # only if you use equations
---
The first paragraph becomes the preview text on the Articles page.

## A heading
Normal **Markdown**: lists, tables, links, `code`.

{% include figure.html src="/assets/images/depot-layout.jpg" alt="Depot yard layout" caption="Figure 1. Yard layout." width="800" height="500" %}
```

3. Commit and push. The URL is `/articles/your-title/`.

**Drafts:** put unfinished writing in `_drafts/` (no date in the filename). It stays private; see it locally with `--drafts`. A ready-made **case-study template** is in `_drafts/case-study-template.md`; for a job search, 2 or 3 good case studies are worth more than many short posts.

**Equations:** set `math: true` and write `$$ ... $$` (inline or on its own lines). Rendered by KaTeX from a CDN.

**Using Notion or WordPress instead?** Write there, then either link to the page from your site or copy the text into a Markdown file. Embedding them in an iframe works but looks inconsistent and is worse for search engines and phones.

---

## Part E. Images, best practices

- Resize before uploading: about **2x the display width** (800 px for a 400 px slot) and **under 200 KB**. Free tool: squoosh.app.
- Formats: **WebP/JPEG** for photos, **PNG/SVG** for diagrams and logos.
- Use lowercase file names with hyphens (`depot-layout.jpg`). GitHub Pages is **case-sensitive**: `Photo.JPG` and `photo.jpg` are different files.
- Always write **alt text** (accessibility and search).
- Use the `figure.html` include: it sets `loading="lazy"`, width/height and a caption for you.
- Don't lazy-load an image at the very top of a page (the hero photo). It should load immediately.

---

## Part F. Before you share the link in job applications

- [ ] Every `TODO` in `_data/` and `_config.yml` is resolved (search the project for `TODO`).
- [ ] Nothing on the site is untrue or unsupported (titles, numbers, "projected" vs "measured").
- [ ] You are comfortable with every contact detail shown publicly. Consider leaving out phone number and home address.
- [ ] The sample article is deleted.
- [ ] Open the site on your phone and in a private window; click every link.
- [ ] The site title and description look right when you paste the link into LinkedIn or WhatsApp.
- [ ] Add the URL to your CV header and your LinkedIn profile.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---------|----------------------|
| Site shows a 404 right after setup | Wait a few minutes; confirm Settings → Pages points to `main` / `(root)` and the repo is named exactly `USERNAME.github.io`. |
| CSS/images missing | A wrong `url`/`baseurl` in `_config.yml`, or a file-name case mismatch. |
| New article doesn't appear | Filename must be `YYYY-MM-DD-title.md`, and the date must not be in the future. |
| Build failed (red ✗ in the Actions tab) | Open the failed run; the message names the file and line. The usual cause is bad YAML indentation (spaces only, never tabs) or a missing `---` in front matter. |
| `bundle install` fails | Check `ruby -v` is 3.x; on Windows, install the DevKit. |
| Equations show as raw `$$` | Add `math: true` to that article's front matter. |
| Changes to `_config.yml` not visible | Restart `jekyll serve`. |

---

## Tips you may not know

- **Front-matter defaults** (in `_config.yml`) give files a layout automatically, which is why articles don't need `layout: post`.
- **`relative_url`** (used in every link here) keeps links working if the site ever moves to a sub-folder.
- **`_data/*.yml`** is a lightweight database: change the data, never the template.
- **`jekyll-seo-tag`** builds the title, description and social-preview tags for you; give each page a `title` and optionally a `description`.
- **`/feed.xml`** is an RSS feed of your articles, generated automatically.
- **Dark mode** is automatic via `prefers-color-scheme` in the CSS.
- **Custom domain** (later): buy a domain, add a file named `CNAME` containing just that domain, then set it under Settings → Pages.
- **Plugins are limited on GitHub Pages**: only an allow-list works (`jekyll-feed`, `jekyll-seo-tag`, `jekyll-sitemap`, ...). For anything else you'd build with GitHub Actions.
- **Google Fonts** are loaded from Google's servers. For maximum privacy and speed you can self-host the font files later.
