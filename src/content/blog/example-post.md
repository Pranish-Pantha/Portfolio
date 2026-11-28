---
title: 'Example post'
description: 'A template showing how blog posts work on this site. Delete me or set draft: false once you have a real post.'
pubDate: 2026-11-27
draft: true
---

This is a **draft**, so it only appears when you run `npm run dev`. It is left out of the production build, and the Blog link stays hidden on the live site until at least one post has `draft: false`.

## Writing a post

Create a Markdown file in `src/content/blog/`. The file name becomes the URL, so `my-first-post.md` is served at `/blog/my-first-post/`. Every post needs this frontmatter:

```yaml
title: 'My first post'
description: 'One sentence shown in the post list and in link previews.'
pubDate: 2026-12-01
draft: false
```

## Code blocks

Fenced code is highlighted and follows the light/dark theme:

```go
func BenchmarkQuickSort(b *testing.B) {
	for i := 0; i < b.N; i++ {
		QuickSort(randomSlice(1_000_000))
	}
}
```

> Blockquotes, lists, images and tables are styled too.

- Posts are listed newest first on `/blog/`.
- The three most recent also show on the home page.
- An RSS feed is generated at `/rss.xml`.
