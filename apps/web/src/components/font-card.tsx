import { buttonVariants, Chip, Link, Surface } from "@heroui/react";

import type { Font } from "#/lib/fonts";

interface FontCardProps {
  font: Font;
  preview: string;
}

function fontStack(name: string) {
  return `"${name}", sans-serif`;
}

export function FontCard({ font, preview }: FontCardProps) {
  return (
    <Surface
      className="w-full rounded-3xl border border-border/70 p-5 shadow-sm sm:p-6"
      variant="default"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2
              className="text-2xl font-semibold"
              style={{ fontFamily: fontStack(font.name) }}
            >
              {font.name}
            </h2>
            <p className="font-mono text-xs text-muted">{font.package}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {font.weight.map((weight) => (
              <Chip key={weight} size="sm" variant="soft">
                {weight}
              </Chip>
            ))}
          </div>
        </div>

        <p
          className="min-h-24 whitespace-pre-wrap text-2xl leading-loose sm:text-3xl"
          style={{ fontFamily: fontStack(font.name) }}
        >
          {preview}
        </p>

        <div className="flex justify-end">
          <Link
            className={buttonVariants({ size: "sm", variant: "secondary" })}
            href={font.url}
            rel="noreferrer"
            target="_blank"
          >
            View on npmx
            <Link.Icon />
          </Link>
        </div>
      </div>
    </Surface>
  );
}
