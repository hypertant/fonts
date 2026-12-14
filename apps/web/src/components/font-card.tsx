import {
  Card,
  ToggleButton,
  ToggleButtonGroup,
  useOverlayState
} from "@heroui/react";
import { IconStar, IconStarFilled } from "@tabler/icons-react";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { FontDetailsDialog } from "#/components/font-details-dialog";
import type { Font } from "#/lib/fonts";

interface FontCardProps {
  font: Font;
  fontSize: number;
  isFavorite: boolean;
  lineHeight: number;
  preview: string;
  onToggleFavorite: () => void;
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

export function FontCard({
  font,
  fontSize,
  isFavorite,
  lineHeight,
  preview,
  onToggleFavorite
}: FontCardProps) {
  const initialWeight = font.weight[0] ?? 400;
  const [weight, setWeight] = useState(initialWeight);
  const [renderedWeight, setRenderedWeight] = useState(initialWeight);
  const [isItalic, setIsItalic] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const requestedWeight = useRef(initialWeight);
  const details = useOverlayState();

  useEffect(() => {
    let active = true;

    if (isWeightLoaded(font.name, renderedWeight, preview)) {
      setIsReady(true);
      return;
    }

    setIsReady(false);
    void loadWeight(font.name, renderedWeight, preview).then(() => {
      if (active) {
        setIsReady(true);
      }
    });

    return () => {
      active = false;
    };
  }, [font.name, renderedWeight, preview]);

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
              <Card.Title>
                <button
                  aria-label={`View ${font.name} details`}
                  className="cursor-pointer text-left hover:underline"
                  style={{ fontFamily: fontStack(font.name), fontWeight: 400 }}
                  type="button"
                  onClick={details.open}
                >
                  {font.name}
                </button>
              </Card.Title>
              <Card.Description className="flex flex-wrap items-center gap-2">
                <span>
                  {font.package} · {font.category}
                </span>
                {font.published ? null : (
                  <span className="rounded-full bg-default px-2 py-0.5 text-[10px] font-medium text-muted">
                    coming soon
                  </span>
                )}
              </Card.Description>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <ToggleButtonGroup
                aria-label={`${font.name} weight`}
                className="gap-1"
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
                    className="h-8 rounded-2xl px-2 text-xs"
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
                className="h-8 rounded-2xl px-2 text-xs"
                isSelected={isItalic}
                onChange={setIsItalic}
              >
                <span className="italic">Italic</span>
              </ToggleButton>

              <button
                aria-label={
                  isFavorite
                    ? `Remove ${font.name} from favorites`
                    : `Add ${font.name} to favorites`
                }
                aria-pressed={isFavorite}
                className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-default/60 before:absolute before:-inset-1.5 before:content-['']"
                type="button"
                onClick={onToggleFavorite}
              >
                {isFavorite ? (
                  <IconStarFilled
                    aria-hidden="true"
                    className="text-warning"
                    size={16}
                  />
                ) : (
                  <IconStar aria-hidden="true" size={16} />
                )}
              </button>
            </div>
          </div>
        </Card.Header>

        <Card.Content>
          <p
            className="whitespace-pre-wrap transition-opacity duration-150"
            lang="my"
            style={{
              fontFamily: fontStack(font.name),
              fontSize: `${fontSize}px`,
              fontStyle: isItalic ? "italic" : "normal",
              fontWeight: renderedWeight,
              lineHeight,
              opacity: isReady ? 1 : 0
            }}
          >
            {preview}
          </p>
        </Card.Content>
      </Card>

      <FontDetailsDialog
        font={font}
        isOpen={details.isOpen}
        onOpenChange={details.setOpen}
      />
    </>
  );
}
