# @hypertant/font-tools

Shared build and publish tooling for the font packages in `apps/`.

Each font package is data-only at the root:

```
apps/<font>/
  tts/            original TTF files
  woff2/          generated WOFF2 files
  metadata.json   family, weights, license, and font file mapping
  package.json    npm metadata and version
  dist/           generated publish folder
```

`metadata.json` maps source files to output weights:

```json
{
  "fonts": [
    { "source": "Pyidaungsu-Regular.ttf", "weight": 400 },
    { "source": "Pyidaungsu-Bold.ttf", "weight": 700 },
    {
      "source": "Pyidaungsu-Numbers.ttf",
      "weight": 400,
      "family": "Pyidaungsu Numbers",
      "variant": "numbers",
      "inIndex": false
    }
  ]
}
```

- `variant` names a separate stylesheet (`numbers.css`) and adds the variant to
  the WOFF2 filename.
- `inIndex: false` keeps a family out of `index.css`.
- `publishSourceFonts: true` copies `tts/*.ttf` into `dist/src/fonts` for
  licenses that require shipping the source.

Commands:

```sh
pnpm fonts build <name>
pnpm fonts build --all
pnpm fonts check <name>
pnpm fonts check --all
pnpm fonts publish <name> [pnpm publish flags]
```
