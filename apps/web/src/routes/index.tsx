import { Input, Label, Slider } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { FontCard } from "#/components/font-card";
import { SiteHeader } from "#/components/site-header";
import { COMPANY } from "#/lib/config";
import { FONTS } from "#/lib/fonts";

export const DEFAULT_PREVIEW =
  "သီဟိုဠ်မှ ဉာဏ်ကြီးရှင်သည် အာယုဝဍ္ဎနဆေးညွှန်းစာကို ဇလွန်ဈေးဘေး ဗာဒံပင်ထက် အဓိဋ္ဌာန်လျက် ဂဃနဏဖတ်ခဲ့သည်။";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [preview, setPreview] = useState(DEFAULT_PREVIEW);
  const [fontSize, setFontSize] = useState(16);
  const [lineHeight, setLineHeight] = useState(1.8);
  const [search, setSearch] = useState("");
  const previewText = preview.trim() ? preview : DEFAULT_PREVIEW;
  const query = search.trim().toLowerCase();
  const visibleFonts = query
    ? FONTS.filter((font) => font.name.toLowerCase().includes(query))
    : FONTS;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10">
      <SiteHeader />

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Preview
          </h1>
        </div>

        <Input
          aria-label="Font preview text"
          fullWidth
          value={preview}
          onChange={(event) => setPreview(event.target.value)}
        />

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
          <Slider
            aria-label="Font size"
            maxValue={32}
            minValue={8}
            step={1}
            value={fontSize}
            onChange={(value) => {
              if (typeof value === "number") {
                setFontSize(value);
              }
            }}
          >
            <Label>Font size</Label>
            <Slider.Output>
              {({ state }) => `${state.getThumbValueLabel(0)}px`}
            </Slider.Output>
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>

          <Slider
            aria-label="Line height"
            formatOptions={{ maximumFractionDigits: 1 }}
            maxValue={2.6}
            minValue={1.2}
            step={0.1}
            value={lineHeight}
            onChange={(value) => {
              if (typeof value === "number") {
                setLineHeight(value);
              }
            }}
          >
            <Label>Line height</Label>
            <Slider.Output />
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>
        </div>

        <Input
          aria-label="Search fonts"
          fullWidth
          placeholder="Search fonts..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      <section aria-label="Available fonts" className="flex flex-col gap-4">
        {visibleFonts.length > 0 ? (
          visibleFonts.map((font) => (
            <FontCard
              font={font}
              fontSize={fontSize}
              key={font.package}
              lineHeight={lineHeight}
              preview={previewText}
            />
          ))
        ) : (
          <p className="text-sm text-muted">
            No fonts match “{search.trim()}”.
          </p>
        )}
      </section>

      <footer className="border-t border-border/70 pt-6 text-xs text-muted">
        <p>
          Repository code uses the MIT license. Font files use the SIL Open Font
          License 1.1.
        </p>
        <p className="mt-2">
          Built by{" "}
          <a
            className="text-accent hover:underline"
            href="https://github.com/sithu-khant"
          >
            Sithu Khant
          </a>{" "}
          at{" "}
          <a className="text-accent hover:underline" href={COMPANY.url}>
            {COMPANY.name}
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
