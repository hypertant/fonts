import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { ErrorComponent } from "#/components/error";
import { NotFoundComponent } from "#/components/not-found";
import { CLOUDFLARE_ANALYTICS_TOKEN } from "#/lib/config";
import { seo } from "#/lib/seo";
import { themeInitScript } from "#/lib/theme";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8"
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      },
      ...seo({
        title: "Myanmar Fonts",
        description:
          "Standardized Myanmar fonts, each available as a small npm package with simple CSS imports."
      })
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      { rel: "icon", href: "/favicon.ico" }
    ],
    scripts:
      CLOUDFLARE_ANALYTICS_TOKEN && import.meta.env.PROD
        ? [
          {
            type: "module",
            src: "https://static.cloudflareinsights.com/beacon.min.js",
            "data-cf-beacon": JSON.stringify({
              token: CLOUDFLARE_ANALYTICS_TOKEN
            })
          }
        ]
        : []
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{themeInitScript}</script>
        <HeadContent />
      </head>
      <body
        className="min-h-screen bg-background font-sans text-foreground antialiased"
        suppressHydrationWarning
      >
        {children}

        <TanStackDevtools
          config={{ panelLocation: "bottom" }}
          eventBusConfig={{ connectToServerBus: true }}
          plugins={[
            {
              id: "tanstack-router",
              name: "Router",
              render: <TanStackRouterDevtoolsPanel />
            }
          ]}
        />

        <Scripts />
      </body>
    </html>
  );
}
