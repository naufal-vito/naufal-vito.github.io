---
title: "Sample article: how to write and publish here"
subtitle: "Delete this file once you have your own first article."
tags: [sample, guide]
math: true
---
This is a sample article. It shows everything an article on this site can do. The first paragraph (up to the first blank line) becomes the short preview on the home and Articles pages.

## 1. Create a file

Save a new file in the `_posts/` folder. The name **must** follow `YYYY-MM-DD-title-with-hyphens.md`. The date in the filename is the publish date, and a date in the future will not be published until that day.

```yaml
---
title: "Reducing truck turnaround time with simulation"
subtitle: "A short case study"      # optional
tags: [logistics, simulation]       # optional
math: true                          # only if the article has equations
---
```

Everything below the second `---` line is plain Markdown.

## 2. Text formatting

You can write **bold**, *italic*, [links](https://jekyllrb.com), and lists:

- Operations research
- Supply chain
- Procurement

1. Numbered lists work too
2. Like this

> A blockquote is good for a key takeaway or a quotation.

## 3. Tables

| Metric | Before | After |
|--------|-------:|------:|
| Example A | 120 | 90 |
| Example B | 45 | 40 |

## 4. Images

Put image files in `assets/images/` and use the figure helper. It adds a caption, lazy loading and reserves space so the page doesn't jump:

{% include figure.html src="/assets/images/sample-figure.svg" alt="Bar chart comparing a before and an after value" caption="Figure 1. Always write meaningful alt text and a caption." width="600" height="300" %}

## 5. Equations

Turn on `math: true` in the front matter. Inline math such as $$x_{ij} \in \{0,1\}$$ sits inside a sentence, and display math gets its own line:

$$
\min \sum_{i \in I} \sum_{j \in J} c_{ij}\, x_{ij}
\quad \text{s.t.} \quad \sum_{j \in J} x_{ij} = 1 \;\; \forall i \in I
$$

## 6. Code

```python
import pandas as pd

df = pd.read_csv("turnaround.csv")
print(df.groupby("gate")["minutes"].mean())
```

## 7. Publish

Commit the file and push. GitHub rebuilds the site in about a minute and the article appears at `/articles/how-to-write-an-article/` (the URL comes from the filename).
