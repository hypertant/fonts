# @hypertant/web

Marketing site for Hypertant Fonts, built with TanStack Start and deployed to
Cloudflare Workers with `cf`.

```sh
pnpm dev
pnpm build
pnpm deploy
```

`cf dev` and `cf build` run Vite with the Cloudflare Vite plugin, so server code
runs in `workerd` locally. The Worker is configured in `cloudflare.config.ts`.

Before the first deploy, sign in with `cf auth login` or set
`CLOUDFLARE_API_TOKEN`. The worker name is `hypertant-fonts`.
