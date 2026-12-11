# @hypertant/aka01

Use the Aka01 Myanmar font with simple CSS imports. No Google Fonts or CDN.

## Install

```sh
npm install @hypertant/aka01
```

## Use

Import the CSS in your app entry file:

```ts
// src/main.ts
import "@hypertant/aka01";
import "./style.css";
```

Then use the font:

```css
body {
  font-family: "Aka01", "Myanmar Text", sans-serif;
}
```

Or import it directly in CSS:

```css
@import "@hypertant/aka01";

body {
  font-family: "Aka01", "Myanmar Text", sans-serif;
}
```

Use one method, not both.

## Imports

| Import                     | Family  | Weights       |
| -------------------------- | ------- | ------------- |
| `@hypertant/aka01`         | `Aka01` | 400, 500, 700 |
| `@hypertant/aka01/400.css` | `Aka01` | 400           |
| `@hypertant/aka01/500.css` | `Aka01` | 500           |
| `@hypertant/aka01/700.css` | `Aka01` | 700           |

`@hypertant/aka01` loads regular (400), medium (500), and bold (700). There is
no variable or italic font. The browser will fake other weights and italics.

## License

Code and CSS: MIT. Font files: SIL Open Font License 1.1. See [`OFL.txt`](./OFL.txt).

Aka01 is copyright (c) 2022–2025 by Moezed.

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
