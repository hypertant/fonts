# Pyidaungsu

Self-host the Pyidaungsu Myanmar font with simple CSS imports. No network requests to Google Fonts or other CDNs.

## Installation

```sh
npm install pyidaungsu
```

## Usage

Import the CSS once in your app entry point, then use the `Pyidaungsu` font family.

```js
import "pyidaungsu"; // 400 and 700
```

```css
body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

You can also import a single weight:

```js
import "pyidaungsu/400.css";
import "pyidaungsu/700.css";
```

Or use CSS directly:

```css
@import "pyidaungsu";
```

## Available imports

| Import                   | Family               | Weights  |
| ------------------------ | -------------------- | -------- |
| `pyidaungsu`             | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/index.css`   | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/400.css`     | `Pyidaungsu`         | 400      |
| `pyidaungsu/700.css`     | `Pyidaungsu`         | 700      |
| `pyidaungsu/numbers.css` | `Pyidaungsu Numbers` | 400      |

### Weights and styles

Pyidaungsu has regular (400) and bold (700) cuts only. It is not a variable font, so there is no `wght` axis to import. There is also no italic cut; browsers synthesise intermediate weights and italics when needed.

### Numbers variant

The default `pyidaungsu` import already supports normal digits: ASCII `0`–`9` render as Latin digits, and Myanmar digit characters `၀`–`၉` render as Myanmar digits.

`numbers.css` is a separate family called `Pyidaungsu Numbers`, where ASCII digits are drawn with Pyidaungsu's Myanmar numeral shapes:

```js
import "pyidaungsu";
import "pyidaungsu/numbers.css";
```

```css
.burmese-numbers {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", sans-serif;
}
```

| Markup | `font-family: "Pyidaungsu"` | `font-family: "Pyidaungsu Numbers", "Pyidaungsu"` |
| ------ | --------------------------- | ------------------------------------------------- |
| `123`  | `123`                       | `၁၂၃`                                             |
| `၁၂၃`  | `၁၂၃`                       | `၁၂၃`                                             |

Importing `numbers.css` does **not** change `font-family: "Pyidaungsu"` automatically. Because `"Pyidaungsu"` already contains ASCII digit glyphs, the numbers family must come first in the stack:

```css
/* Does not use the numbers variant: 123 stays 123 */
body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}

/* Uses the numbers variant: 123 renders as ၁၂၃ */
body {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

`Pyidaungsu Numbers` only has a 400 cut. Applying it to all body text means bold text is synthesised by the browser instead of using the real Pyidaungsu Bold. Apply it to specific elements or spans if you want to keep real bold text elsewhere on the page.

## What's included

- `src/files/*.woff2` — the web font files
- `src/*.css` — ready-to-use `@font-face` declarations
- `metadata.json` — family, weights, styles and license metadata
- `OFL.txt` — the SIL Open Font License for the font files

## License

The package code and CSS are licensed under the MIT License. The Pyidaungsu font files are licensed under the SIL Open Font License, Version 1.1. See [`OFL.txt`](./OFL.txt) for the full font license text.

Pyidaungsu is copyright (c) 2014 and 2016 by MCF (Myanmar Computer Federation).
