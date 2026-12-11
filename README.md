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
import "pyidaungsu/wght.css"; // Specify the weight axis
import "pyidaungsu/wght-italic.css"; // Specify the weight axis and style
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
@import "pyidaungsu/wght.css";
```

## Available imports

| Import                       | Family               | Weights  |
| ---------------------------- | -------------------- | -------- |
| `pyidaungsu`                 | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/index.css`       | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/wght.css`        | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/wght-italic.css` | `Pyidaungsu`         | 400, 700 |
| `pyidaungsu/400.css`         | `Pyidaungsu`         | 400      |
| `pyidaungsu/700.css`         | `Pyidaungsu`         | 700      |
| `pyidaungsu/numbers.css`     | `Pyidaungsu Numbers` | 400      |

### About the `wght` files

Pyidaungsu is not a variable font. The `wght.css` file is named for compatibility with packages such as `@fontsource-variable/inter`, but it loads the two available static cuts (regular 400 and bold 700). Browsers may synthesise intermediate weights and italics when needed.

### Italic

Pyidaungsu has no true italic cut. `wght-italic.css` loads the roman faces, so browsers synthesise an oblique for italic text. Import either `wght.css` or `wght-italic.css`, not both.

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
