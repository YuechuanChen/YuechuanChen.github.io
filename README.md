# Personal site

The three homepage sections share `index.html`. GitHub Pages runs Jekyll on pushes to `main` and serves the resulting static site.

## Edit in a browser

1. Open [Pages CMS](https://app.pagescms.org/) and sign in with GitHub.
2. On first use, install the Pages CMS GitHub App for `YuechuanChen/YuechuanChen.github.io` and open the `main` branch.
3. Choose **Moments** or **Tech Notes**, create an entry, fill in the title and content, and optionally upload a cover or insert images in the body. Save the entry, then wait for GitHub Pages to deploy.

The **About Me** entry opens the site's JSON content file. The repository is public. Keep private drafts and their attachments outside this repository.

## Edit files directly

| Content | Source |
| --- | --- |
| About Me and its EN, 中文 and 日本語 copy | `_data/about.json` |
| Moments | One Markdown file per entry in `_moments/` |
| Tech Notes | One Markdown file per note in `_notes/` |
| Uploaded images | `assets/uploads/` |

For a Moment, copy the structure of `_moments/welcome.md`. Set `title` and `date`. Dates without an offset use Shanghai time. The Markdown body and the `cover`, `cover_alt` and `language` fields are optional. The filename determines the detail URL, so keep it stable when editing a published post.

A note uses `title`, `date`, `field`, `topic`, and `kind` in its front matter, followed by its Markdown body. Optionally set `source`, `cover`, and `cover_alt`. To localize a note, set `title_zh`, `title_ja`, `source_zh`, `source_ja`, `body_zh`, or `body_ja`. Omitted translations fall back to the base copy. Use root-relative media URLs such as `/assets/uploads/example.jpg` in Markdown. The current classification keys are in `.pages.yml` and their display names are in `tech-library.js`.

Jekyll creates the Moments listing and details, the Tech Notes search index, and the individual note payloads. To preview source locally, use the GitHub Pages version of Jekyll. Opening the source HTML directly bypasses that rendering.
