# @hypertant/padauk

Use the Padauk Myanmar font with simple CSS imports. No Google Fonts or CDN.

## Install

```sh
npm install @hypertant/padauk
```

## Use

Import the CSS in your app entry file:

```ts
// src/main.ts
import "@hypertant/padauk";
import "./style.css";
```

Then use the font:

```css
body {
  font-family: "Padauk", "Myanmar Text", sans-serif;
}
```

Or import it directly in CSS:

```css
@import "@hypertant/padauk";

body {
  font-family: "Padauk", "Myanmar Text", sans-serif;
}
```

Use one method, not both.

## Imports

| Import                      | Family   | Weights                 |
| --------------------------- | -------- | ----------------------- |
| `@hypertant/padauk`         | `Padauk` | 400, 500, 600, 700, 800 |
| `@hypertant/padauk/400.css` | `Padauk` | 400                     |
| `@hypertant/padauk/500.css` | `Padauk` | 500                     |
| `@hypertant/padauk/600.css` | `Padauk` | 600                     |
| `@hypertant/padauk/700.css` | `Padauk` | 700                     |
| `@hypertant/padauk/800.css` | `Padauk` | 800                     |

`@hypertant/padauk` loads regular (400), medium (500), semibold (600), bold
(700), and extrabold (800). There is no variable or italic font. The browser
will fake other weights and italics.

## License

Code and CSS: MIT. Font files: SIL Open Font License 1.1. See [`OFL.txt`](./OFL.txt).

Padauk is copyright (c) 2001–2025 by SIL Global.

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
