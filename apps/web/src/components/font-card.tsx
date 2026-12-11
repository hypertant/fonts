import {
  buttonVariants,
  Card,
  Link,
  ToggleButton,
  ToggleButtonGroup
} from "@heroui/react";
import { useState } from "react";

import type { Font } from "#/lib/fonts";

interface FontCardProps {
  font: Font;
  preview: string;
}

function fontStack(name: string) {
  return `"${name}", sans-serif`;
}

export function FontCard({ font, preview }: FontCardProps) {
  const [weight, setWeight] = useState(font.weight[0] ?? 400);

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

          <ToggleButtonGroup
            aria-label={`${font.name} weight`}
            className="gap-1.5"
            disallowEmptySelection
            isDetached
            selectedKeys={new Set([String(weight)])}
            selectionMode="single"
            size="sm"
            onSelectionChange={(keys) => {
              const [next] = keys;

              if (next !== undefined) {
                setWeight(Number(next));
              }
            }}
          >
            {font.weight.map((option) => (
              <ToggleButton
                className="h-6 rounded-2xl px-2.5 text-xs"
                id={String(option)}
                key={option}
                style={{ fontWeight: option }}
              >
                {option}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </div>
      </Card.Header>

      <Card.Content>
        <p
          className="min-h-24 whitespace-pre-wrap text-lg leading-loose sm:text-xl"
          style={{ fontFamily: fontStack(font.name), fontWeight: weight }}
        >
          {preview}
        </p>
      </Card.Content>

      <Card.Footer>
        <Link
          className={buttonVariants({ size: "sm", variant: "ghost", className: "text-accent" })}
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
