import { Button, buttonVariants, Link, useTheme } from "@heroui/react";
import { IconBrandGithub, IconMoon, IconSun } from "@tabler/icons-react";
import { useEffect } from "react";

import { AboutDialog } from "#/components/about-dialog";
import { COMPANY } from "#/lib/config";

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');

    if (meta) {
      meta.setAttribute(
        "content",
        resolvedTheme === "dark" ? "#060606" : "#f5f5f5"
      );
    }
  }, [resolvedTheme]);

  return (
    <header className="flex items-center justify-between gap-4">
      <a className="flex items-center gap-3" href="/">
        <img
          alt={COMPANY.name}
          className="h-7 w-auto select-none"
          src="/logo.svg"
        />
        <span className="text-lg font-semibold tracking-tight hidden md:inline">
          Fonts
        </span>
      </a>

      <div className="flex items-center gap-2">
        <AboutDialog />

        <Link
          aria-label="View the font repository on GitHub"
          className={buttonVariants({
            isIconOnly: true,
            size: "sm",
            variant: "ghost"
          })}
          href={COMPANY.repositoryUrl}
          rel="noreferrer"
          target="_blank"
        >
          <IconBrandGithub aria-hidden="true" size={18} />
        </Link>

        <Button
          aria-label="Toggle theme"
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <IconSun aria-hidden="true" className="hidden dark:block" size={18} />
          <IconMoon
            aria-hidden="true"
            className="block dark:hidden"
            size={18}
          />
        </Button>
      </div>
    </header>
  );
}
