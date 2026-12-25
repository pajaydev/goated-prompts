# 🐐 Goated Prompts

Coding prompts that work, credited to the people who wrote them.

**[Browse the prompts →](https://pajaydev.github.io/goated-prompts/)**

[![Goated Prompts](public/og.png)](https://pajaydev.github.io/goated-prompts/)

Good prompts get posted, bookmarked and never found again. This keeps them in one place, sorted by when you'd use them: plan, build, debug, perf, test, review, docs, ship and agents.

## Add a prompt

**The easy way:** [fill in this form](../../issues/new?template=suggest-a-prompt.yml). No git needed.

**With a pull request:** add a block to [`prompts.md`](prompts.md). The site updates once it's merged.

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

Link to the original post, so the author gets credit. If the use case is already there, add your `###` block under it. If you're only sharing part of a prompt, add `excerpt: true`.

## Run it locally

You need Node 24.

```sh
npm install
npm run dev
```

Then open <http://127.0.0.1:5173/goated-prompts/>.

## Credit and removal

The prompts belong to the people who wrote them. If one is yours and you want it changed or removed, [open an issue](../../issues/new) and it will be done.

## License

The site's code is [MIT](LICENSE). The prompts are not covered by it.
