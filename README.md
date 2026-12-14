# Fonts

A collection of standardized Myanmar fonts, each available as a small npm package with simple CSS imports.

For more information, visit [fonts.hypertant.com](https://fonts.hypertant.com).

## Fonts

- [Aka01](https://www.npmjs.com/package/@hypertant/aka01)
- [Myanmar Angoun](https://www.npmjs.com/package/@hypertant/myanmarangoun)
- [Myanmar Chatu](https://www.npmjs.com/package/@hypertant/myanmarchatu)
- [Myanmar Gantgaw](https://www.npmjs.com/package/@hypertant/myanmargantgaw)
- [Myanmar3](https://www.npmjs.com/package/@hypertant/myanmar3)
- [Padauk](https://www.npmjs.com/package/@hypertant/padauk)
- [Pyidaungsu](https://www.npmjs.com/package/@hypertant/pyidaungsu)

## Development

Each font keeps its original TTFs in `apps/<font>/tts/`. The shared builder in
`packages/font-tools/` generates `apps/<font>/woff2/` and a publish-ready
`apps/<font>/dist/` that matches the existing npm package layout.

```sh
pnpm build                                # build every package
pnpm --filter @hypertant/pyidaungsu build # build one font

pnpm --filter @hypertant/pyidaungsu publish
# or
pnpm font publish @hypertant/pyidaungsu
```

`pnpm publish` treats its positional argument as a folder, so publish through
`--filter` (or the `pnpm font publish` shortcut). The npm version lives in the
font's `package.json`.

Every font listed on the website is expected to have a published npm package.

## License

Repository code uses the MIT license. Font files keep their upstream licenses
(SIL Open Font License 1.1, LGPL 2.1 or later, or Apache License 2.0); see each
font directory for its license file.

Built by [Sithu Khant](https://github.com/sithu-khant) at [Hypertant](https://hypertant.com).
