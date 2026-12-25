# Goated Prompts

Coding prompts that work, credited to the people who wrote them.

All prompts live in [`prompts.md`](prompts.md). The site is built from that file, so adding a prompt means editing one markdown file.

## Add a prompt

There are two ways:

- **No git needed:** open a [Suggest a prompt](../../issues/new?template=suggest-a-prompt.yml) issue and fill in the form. A maintainer adds it for you.
- **Pull request:** edit `prompts.md` (the pencil icon on GitHub works) and open a pull request. A check builds the site and tells you if a field is missing. Once merged, the site updates on its own within a couple of minutes.

To add a new use case, add a `##` section. To add another author's take on an existing use case, add a `###` block under it.

````markdown
## Cleanup pass
stage: review
when: After the agent finishes a diff, before you review it.

### @author
source: https://x.com/author/status/123
why: One line on why this prompt is good.

```prompt
The prompt text. Use {{variables}} for anything the reader should fill in.
```
````

- `stage` is one of `plan`, `build`, `debug`, `perf`, `test`, `review`, `docs`, `ship`, `agents`.
- `source` must link to the original post, so the author gets credit.
- `why` is required. If nobody can say in one line why a prompt is good, it does not belong here.
- Add `excerpt: true` if the text is incomplete. The site then links to the source instead of offering Copy.
- If the prompt itself contains triple backticks, open and close the block with four.

## Credit and removal

Every prompt names its author and links to where it was posted. The prompts belong to the people who wrote them.

If a prompt of yours is here and you want it changed, credited differently or removed, open an issue or a pull request and it will be done.

## License

The site's code is under the [MIT License](LICENSE).

The prompts in `prompts.md` are not covered by it. They belong to their authors and are shared here with credit.

## Run it locally

Needs Node 24 (see `.node-version`).

```sh
npm install
npm run dev
```

Then open <http://127.0.0.1:5173/goated-prompts/>.

## How it is put together

The site is an [Astro](https://astro.build) project that builds to static files.

| Path | What it is |
|---|---|
| `prompts.md` | Every prompt. The only file most contributors touch. |
| `app/lib/prompts.ts` | Reads, parses and checks `prompts.md` at build time. |
| `app/lib/stages.ts` | The list of stages and their icons. |
| `app/lib/site.ts` | Site name, address and base path. |
| `app/pages/` | The home page, one page per use case, the 404 page and the sitemap. |
| `app/components/App.astro` | The page markup. |
| `app/scripts/app.js` | Filters, cards and the prompt popup in the browser. |
| `.github/workflows/deploy.yml` | Builds the site and publishes it to GitHub Pages on every push to `main`. |
| `.github/workflows/check.yml` | Builds the site for every pull request, so a broken `prompts.md` is caught before merge. |
