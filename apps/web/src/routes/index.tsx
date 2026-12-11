import { TextArea } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { FontCard } from "#/components/font-card";
import { SiteHeader } from "#/components/site-header";
import { COMPANY } from "#/lib/config";
import { FONTS } from "#/lib/fonts";

export const DEFAULT_PREVIEW =
  "သင်္ကြန်ဟူသော ဝေါဟာရသည် သင်္ကန္တခေါ် ပါဠိဘာသာ၊ သင်္ကြန္တခေါ် သက္ကတဘာသာမှ သက်ဆင်းလာသော ဝေါဟာရဖြစ်သည်။ သင်္ကန္တ၊ သင်္ကြန္တဟူသည် ကူးပြောင်းခြင်းဟု အနက်အဓိပ္ပာယ်ရသည်။ တပေါင်းလတွင် မြန်မာနှစ် တစ်နှစ်ကုန်ဆုံးကာ နှစ်ဟောင်းကုန်၍ တန်ခူးလတွင် နှစ်သစ်ကြုံရသောကာလ၊ နှစ်သစ်ကူးပြောင်းသောကာလဟု ဆိုလိုရင်းဖြစ်သည်။";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [preview, setPreview] = useState(DEFAULT_PREVIEW);
  const previewText = preview.trim() ? preview : DEFAULT_PREVIEW;

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10">
      <SiteHeader />

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Preview every font
          </h1>
          <p className="max-w-2xl text-muted">
            Type below to preview the text in every available Myanmar font. Each
            family ships as a small npm package with simple CSS imports.
          </p>
        </div>

        <TextArea
          aria-label="Font preview text"
          className="min-h-32"
          fullWidth
          rows={4}
          value={preview}
          onChange={(event) => setPreview(event.target.value)}
        />
      </section>

      <section aria-label="Available fonts" className="flex flex-col gap-4">
        {FONTS.map((font) => (
          <FontCard font={font} key={font.package} preview={previewText} />
        ))}
      </section>

      <footer className="border-t border-border/70 pt-6 text-sm text-muted">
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
