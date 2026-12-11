# @hypertant/myanmar3

Use the Myanmar3 Myanmar font with simple CSS imports. No Google Fonts or CDN.

## Install

```sh
npm install @hypertant/myanmar3
```

## Use

Import the CSS in your app entry file:

```ts
// src/main.ts
import "@hypertant/myanmar3";
import "./style.css";
```

Then use the font:

```css
body {
  font-family: "Myanmar3", "Myanmar Text", sans-serif;
}
```

Or import it directly in CSS:

```css
@import "@hypertant/myanmar3";

body {
  font-family: "Myanmar3", "Myanmar Text", sans-serif;
}
```

Use one method, not both.

## Imports

| Import                        | Family     | Weights |
| ----------------------------- | ---------- | ------- |
| `@hypertant/myanmar3`         | `Myanmar3` | 400     |
| `@hypertant/myanmar3/400.css` | `Myanmar3` | 400     |

Myanmar3 only includes regular (400). There is no bold, medium, variable, or
italic font. The browser will fake bold and italics.

## License

Code and CSS: MIT. Font files: GNU Lesser General Public License 2.1 or later.
See [`LICENSE`](./LICENSE) and [`LGPL.txt`](./LGPL.txt).

Myanmar3 is copyright (c) 2005 by Myanmar NLP. The original TTF is available in
the source repository at `tts/Myanmar3.ttf` to satisfy the LGPL source
requirement.

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
