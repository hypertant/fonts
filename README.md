# Pyidaungsu

Use the Pyidaungsu Myanmar font on your website with simple CSS imports. No Google Fonts or CDN requests.

## Install

```sh
npm install pyidaungsu
```

## Use

Import the CSS once in your app. Then use the `Pyidaungsu` font family.

```js
import "pyidaungsu"; // 400 and 700
```

```css
body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

If you need only one weight:

```js
import "pyidaungsu/400.css";
import "pyidaungsu/700.css";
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

Pyidaungsu has only regular (400) and bold (700) weights. It is not a variable font, so there is no `wght` axis. It has no italic version. If you use another weight or italic, the browser will make a fake one.

### Numbers

The default `pyidaungsu` import already supports numbers. ASCII digits (`0`–`9`) show as Latin digits. Myanmar digits (`၀`–`၉`) show as Myanmar digits.

`numbers.css` is a separate family called `Pyidaungsu Numbers`. In this family, ASCII digits have Myanmar numeral shapes.

```js
import "pyidaungsu";
import "pyidaungsu/numbers.css";
```

```css
.burmese-numbers {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", sans-serif;
}
```

| Input | `font-family: "Pyidaungsu"` | `font-family: "Pyidaungsu Numbers", "Pyidaungsu"` |
| ----- | --------------------------- | ------------------------------------------------- |
| `123` | `123`                       | `၁၂၃`                                             |
| `၁၂၃` | `၁၂၃`                       | `၁၂၃`                                             |

`numbers.css` does **not** change `font-family: "Pyidaungsu"` by itself. `"Pyidaungsu"` already has shapes for ASCII digits, so the numbers family must come first:

```css
/* This uses Latin digits: 123 stays 123 */
body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}

/* This uses the numbers family: 123 becomes ၁၂၃ */
body {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", "Myanmar Text", sans-serif;
}
```

`Pyidaungsu Numbers` has only a 400 weight. If you use it for all body text, bold text will be faked by the browser, not the real Pyidaungsu Bold. Use it on small parts of the page if you want real bold text elsewhere.

## License

The package code and CSS use the MIT License. The Pyidaungsu font files use the SIL Open Font License, Version 1.1. See [`OFL.txt`](./OFL.txt) for the full font license.

Pyidaungsu is copyright (c) 2014 and 2016 by MCF (Myanmar Computer Federation).

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
