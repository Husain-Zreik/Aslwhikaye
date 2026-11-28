# Meta ads (Facebook / Instagram)

One minimal design, the jar and the two offers, at the three sizes Meta uses:

| File | Size | Placement |
|---|---|---|
| `ad-1080x1350` | 4:5 | Feed (Facebook and Instagram). The one to boost: it takes the most room in the feed |
| `ad-1080x1080` | 1:1 | Feed, right column, Marketplace |
| `ad-1080x1920` | 9:16 | Stories and Reels (content kept inside the 14% top and bottom that Meta's own UI covers) |

The source is `brand/ad.html` (the site's colours, the Alexandria font, `public/jar.webp` and `public/seal.webp`).
To change a price, edit it there and render again: serve a folder holding `ad.html` as `index.html`,
`jar.webp`, `seal.webp` and the fonts it names (in `fonts/`), then screenshot it at each size with the
`<body>` class set to `s45`, `s11` or `s916`.
