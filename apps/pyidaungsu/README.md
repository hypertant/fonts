# @hypertant/pyidaungsu

Use the Pyidaungsu Myanmar font with simple CSS imports. No Google Fonts or CDN.

## Install

```sh
npm install @hypertant/pyidaungsu
```

## Use

Import the CSS in your app entry file:

```ts
// src/main.ts
import "@hypertant/pyidaungsu";
import "./style.css";
```

Then use the font:

```css
body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

Or import it directly in CSS:

```css
@import "@hypertant/pyidaungsu";

body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

Use one method, not both.

## Imports

| Import                              | Family               | Weights  |
| ----------------------------------- | -------------------- | -------- |
| `@hypertant/pyidaungsu`             | `Pyidaungsu`         | 400, 700 |
| `@hypertant/pyidaungsu/400.css`     | `Pyidaungsu`         | 400      |
| `@hypertant/pyidaungsu/700.css`     | `Pyidaungsu`         | 700      |
| `@hypertant/pyidaungsu/numbers.css` | `Pyidaungsu Numbers` | 400      |

`@hypertant/pyidaungsu` loads regular (400) and bold (700). There is no variable or italic font. The browser will fake other weights and italics.

## Numbers

`@hypertant/pyidaungsu` already supports normal numbers. `numbers.css` is a separate family that turns ASCII digits (`123`) into Myanmar numerals (`၁၂၃`):

```css
.burmese-numbers {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", sans-serif;
}
```

The numbers family must come first in the font stack. It has only a 400 weight, so bold text will be faked.

## License

Code and CSS: MIT. Font files: SIL Open Font License 1.1. See [`OFL.txt`](./OFL.txt).

Pyidaungsu is copyright (c) 2014 and 2016 by MCF (Myanmar Computer Federation).

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
