import { buttonVariants, Card, Chip, Link } from "@heroui/react";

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
    <Card className="w-full">
      <Card.Header>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Card.Title style={{ fontFamily: fontStack(font.name) }}>
              {font.name}
            </Card.Title>
            <Card.Description>{font.package}</Card.Description>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {font.weight.map((weight) => (
              <Chip key={weight} size="sm" variant="soft">
                {weight}
              </Chip>
            ))}
          </div>
        </div>
      </Card.Header>

      <Card.Content>
        <p
          className="min-h-24 whitespace-pre-wrap text-lg leading-loose sm:text-xl"
          style={{ fontFamily: fontStack(font.name) }}
        >
          {preview}
        </p>
      </Card.Content>

      <Card.Footer>
        <Link
          className={buttonVariants({ size: "sm", variant: "secondary" })}
          href={font.url}
          rel="noreferrer"
          target="_blank"
        >
          View on npmx
          <Link.Icon />
        </Link>
      </Card.Footer>
    </Card>
  );
}
