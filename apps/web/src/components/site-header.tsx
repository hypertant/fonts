import { buttonVariants, Link } from "@heroui/react";
import { IconBrandGithub } from "@tabler/icons-react";

import { COMPANY } from "#/lib/config";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <a className="flex items-center gap-3" href="/">
        <img alt={COMPANY.name} className="h-10 w-auto" src="/logo.svg" />
        <span className="text-lg font-semibold tracking-tight">
          {COMPANY.name} Fonts
        </span>
      </a>

      <Link
        aria-label="View the font repository on GitHub"
        className={buttonVariants({
          isIconOnly: true,
          size: "sm",
          variant: "secondary"
        })}
        href={COMPANY.repositoryUrl}
        rel="noreferrer"
        target="_blank"
      >
        <IconBrandGithub aria-hidden="true" size={18} />
      </Link>
    </header>
  );
}
