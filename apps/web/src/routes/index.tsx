import { Input } from "@heroui/react";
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
  const previewText = preview.trim() ? preview : DEFAULT_PREVIEW;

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
      </section>

      <section aria-label="Available fonts" className="flex flex-col gap-4">
        {FONTS.map((font) => (
          <FontCard font={font} key={font.package} preview={previewText} />
        ))}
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
