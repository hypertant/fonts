# Hypertant Fonts

A monorepo of self-hostable Myanmar fonts and the website that showcases them.

## Packages

| Path              | Package                 | Description                                                  |
| ----------------- | ----------------------- | ------------------------------------------------------------ |
| `apps/pyidaungsu` | `@hypertant/pyidaungsu` | Pyidaungsu Myanmar font with simple CSS imports              |
| `apps/aka01`      | `@hypertant/aka01`      | Aka01 Myanmar font with simple CSS imports                   |
| `apps/myanmar3`   | `@hypertant/myanmar3`   | Myanmar3 Myanmar font with simple CSS imports                |
| `apps/web`        | `@hypertant/web`        | TanStack Start site deployed to Cloudflare Workers with `cf` |

## Development

Install dependencies once from the repo root:

```sh
pnpm install
```

Common commands run through Turborepo:

```sh
pnpm dev       # start the web app
pnpm build     # build every package
pnpm check     # build and type-check
pnpm lint      # lint every package
pnpm format    # format the repo with Biome
```

Run a command for one package with a filter:

```sh
pnpm --filter @hypertant/pyidaungsu build
pnpm --filter @hypertant/web dev
```

## Publishing a font

Font packages are published independently:

```sh
pnpm --filter @hypertant/pyidaungsu publish
```

## License

Repository code and CSS: MIT. Font files: SIL Open Font License 1.1. Each font
package ships its own `LICENSE` and `OFL.txt`.
