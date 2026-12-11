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

`numbers.css` exposes the same typeface as the separate `Pyidaungsu Numbers` family. In this cut, ASCII digits (`0`–`9`) are drawn with Pyidaungsu's Myanmar numeral shapes.

```css
.burmese-numbers {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", sans-serif;
}
```

## What's included

- `src/files/*.woff2` — the web font files
- `src/*.css` — ready-to-use `@font-face` declarations
- `metadata.json` — family, weights, styles and license metadata
- `OFL.txt` — the SIL Open Font License for the font files

## License

The package code and CSS are licensed under the MIT License. The Pyidaungsu font files are licensed under the SIL Open Font License, Version 1.1. See [`OFL.txt`](./OFL.txt) for the full font license text.

Pyidaungsu is copyright (c) 2014 and 2016 by MCF (Myanmar Computer Federation).
