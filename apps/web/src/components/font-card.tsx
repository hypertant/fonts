import {
  Button,
  buttonVariants,
  Card,
  Link,
  ToggleButton,
  ToggleButtonGroup,
  useOverlayState
} from "@heroui/react";
import { IconBook2 } from "@tabler/icons-react";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { FontDetailsDialog } from "#/components/font-details-dialog";
import type { Font } from "#/lib/fonts";

interface FontCardProps {
  font: Font;
  preview: string;
}

function fontStack(name: string) {
  return `"${name}", sans-serif`;
}

function fontFaceDescriptor(name: string, weight: number) {
  return `${weight} 1em "${name}"`;
}

function supportsFontLoading() {
  return typeof document !== "undefined" && "fonts" in document;
}

function isWeightLoaded(name: string, weight: number, text: string) {
  return (
    supportsFontLoading() &&
    document.fonts.check(fontFaceDescriptor(name, weight), text)
  );
}

async function loadWeight(name: string, weight: number, text: string) {
  if (!supportsFontLoading()) {
    return Promise.resolve();
  }

  return document.fonts
    .load(fontFaceDescriptor(name, weight), text)
    .then(() => undefined)
    .catch(() => undefined);
}

export function FontCard({ font, preview }: FontCardProps) {
  const initialWeight = font.weight[0] ?? 400;
  const [weight, setWeight] = useState(initialWeight);
  const [renderedWeight, setRenderedWeight] = useState(initialWeight);
  const [isItalic, setIsItalic] = useState(false);
  const requestedWeight = useRef(initialWeight);
  const details = useOverlayState();

  useEffect(() => {
    for (const option of font.weight) {
      void loadWeight(font.name, option, preview);
    }
  }, [font.name, font.weight, preview]);

  function handleCardClick(event: MouseEvent<HTMLDivElement>) {
    if (window.getSelection()?.toString()) {
      return;
    }

    if (event.target instanceof Element && event.target.closest("a, button")) {
      return;
    }

    details.open();
  }

  function selectWeight(next: number) {
    setWeight(next);
    requestedWeight.current = next;

    if (isWeightLoaded(font.name, next, preview)) {
      setRenderedWeight(next);
      return;
    }

    void loadWeight(font.name, next, preview).then(() => {
      if (
        requestedWeight.current === next &&
        isWeightLoaded(font.name, next, preview)
      ) {
        setRenderedWeight(next);
      }
    });
  }

  return (
    <>
      <Card
        className="w-full cursor-pointer transition-colors hover:border-accent/40"
        onClick={handleCardClick}
      >
        <Card.Header>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <Card.Title style={{ fontFamily: fontStack(font.name) }}>
                {font.name}
              </Card.Title>
              <Card.Description>{font.package}</Card.Description>
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
                    selectWeight(Number(next));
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

              <ToggleButton
                aria-label={`${font.name} italic`}
                className="h-6 rounded-2xl px-2.5 text-xs"
                isSelected={isItalic}
                onChange={setIsItalic}
              >
                <span className="italic">Italic</span>
              </ToggleButton>
            </div>
          </div>
        </Card.Header>

        <Card.Content>
          <p
            className="min-h-24 whitespace-pre-wrap text-lg leading-loose sm:text-xl"
            style={{
              fontFamily: fontStack(font.name),
              fontStyle: isItalic ? "italic" : "normal",
              fontWeight: renderedWeight
            }}
          >
            {preview}
          </p>
        </Card.Content>

        <Card.Footer className="justify-between gap-3">
          <Button
            className="text-accent"
            size="sm"
            variant="ghost"
            onPress={details.open}
          >
            <IconBook2 aria-hidden="true" size={16} />
            Details
          </Button>

          <Link
            className={buttonVariants({
              size: "sm",
              variant: "ghost",
              className: "text-accent"
            })}
            href={font.url}
            rel="noreferrer"
            target="_blank"
          >
            View on npmx
            <Link.Icon />
          </Link>
        </Card.Footer>
      </Card>

      <FontDetailsDialog
        font={font}
        isOpen={details.isOpen}
        onOpenChange={details.setOpen}
      />
    </>
  );
}
