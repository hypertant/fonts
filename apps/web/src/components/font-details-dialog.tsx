import {
  Button,
  Link,
  Modal,
  Spinner,
  Tabs,
  ToggleButton,
  ToggleButtonGroup
} from "@heroui/react";
import { IconCheck, IconCopy, IconDownload } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { downloadFont } from "#/lib/font-download";
import type { Font } from "#/lib/fonts";
import { fontStyleLabel } from "#/lib/fonts";

const PACKAGE_MANAGERS = [
  { id: "npm", label: "npm", command: "npm install" },
  { id: "pnpm", label: "pnpm", command: "pnpm add" },
  { id: "yarn", label: "yarn", command: "yarn add" },
  { id: "bun", label: "bun", command: "bun add" }
] as const;

const PACKAGE_MANAGER_STORAGE_KEY = "font-package-manager";

type PackageManager = (typeof PACKAGE_MANAGERS)[number]["id"];

function readStoredPackageManager(): PackageManager {
  if (typeof window === "undefined") {
    return "npm";
  }

  try {
    const stored = window.localStorage.getItem(PACKAGE_MANAGER_STORAGE_KEY);

    return (
      PACKAGE_MANAGERS.find((manager) => manager.id === stored)?.id ?? "npm"
    );
  } catch {
    return "npm";
  }
}

let packageManagerSnapshot: PackageManager | null = null;
const packageManagerListeners = new Set<() => void>();

function getPackageManagerSnapshot() {
  if (packageManagerSnapshot === null) {
    packageManagerSnapshot = readStoredPackageManager();
  }

  return packageManagerSnapshot;
}

function subscribeToPackageManager(listener: () => void) {
  packageManagerListeners.add(listener);

  return () => {
    packageManagerListeners.delete(listener);
  };
}

function selectPackageManager(id: string) {
  const next =
    PACKAGE_MANAGERS.find((manager) => manager.id === id)?.id ?? "npm";

  packageManagerSnapshot = next;

  try {
    window.localStorage.setItem(PACKAGE_MANAGER_STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable, the selection still applies for this session.
  }

  for (const listener of packageManagerListeners) {
    listener();
  }
}

function usePackageManager() {
  const packageManager = useSyncExternalStore<PackageManager>(
    subscribeToPackageManager,
    getPackageManagerSnapshot,
    () => "npm"
  );

  return { packageManager, selectPackageManager };
}

function installCommand(packageManager: PackageManager) {
  return (
    PACKAGE_MANAGERS.find((manager) => manager.id === packageManager)
      ?.command ?? "npm install"
  );
}

function titleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function familyStack(font: Font) {
  return `"${font.name}", "Myanmar Text", sans-serif`;
}

function cssExample(font: Font) {
  return `@import "${font.package}";

body {
  font-family: ${familyStack(font)};
}`;
}

function jsExample(font: Font) {
  return `import "${font.package}";
import "./style.css";`;
}

function styleExample(font: Font) {
  return `body {
  font-family: ${familyStack(font)};
}`;
}

function italicExample(font: Font) {
  return `.italic {
  font-family: ${familyStack(font)};
  font-style: italic;
}`;
}

function cdnExample(font: Font) {
  return `<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/${font.package}@${font.version}/src/index.css"
/>

<style>
  body {
    font-family: ${familyStack(font)};
  }
</style>`;
}

function numbersExample(font: Font) {
  return `.burmese-numbers {
  font-family: "${font.numbers?.family}", ${familyStack(font)};
}`;
}

function importsFor(font: Font) {
  return [
    {
      name: font.package,
      family: font.name,
      weights: font.weight.join(", ")
    },
    ...font.weight.map((weight) => ({
      name: `${font.package}/${weight}.css`,
      family: font.name,
      weights: String(weight)
    })),
    ...(font.numbers
      ? [
          {
            name: `${font.package}/${font.numbers.stylesheet}`,
            family: font.numbers.family,
            weights: "400"
          }
        ]
      : [])
  ];
}

function aiPrompt(font: Font, packageManager: PackageManager) {
  const style = fontStyleLabel(font.category).toLowerCase();
  const italicNote = font.styles.includes("italic")
    ? `${font.name} includes an italic face; use it with font-style: italic.`
    : `${font.name} has no italic face; the browser synthesizes italics with font-style: italic.`;

  return `# Set up the ${font.name} font

Please add the ${font.name} font to this project. It is a ${style} Myanmar font published as ${font.package} v${font.version} (font version ${font.fontVersion}).

## Font details

- Family name: ${font.name}
- Package: ${font.package}@${font.version}
- Weights: ${font.weight.join(", ")}
- Styles: ${font.styles.map(titleCase).join(", ")}
- Type: ${font.variable ? "Variable" : "Static"}
- Source: ${font.source}
- npm: ${font.url}

## Install

\`\`\`sh
${installCommand(packageManager)} ${font.package}
\`\`\`

## Usage

Import the whole package (all weights) in your global stylesheet:

\`\`\`css
@import "${font.package}";
\`\`\`

Or import it from TypeScript/JavaScript:

\`\`\`ts
import "${font.package}";
\`\`\`

Then apply it in CSS:

\`\`\`css
${styleExample(font)}
\`\`\`

To load only a specific weight, import a weight stylesheet instead:

\`\`\`css
${font.weight.map((weight) => `@import "${font.package}/${weight}.css";`).join("\n")}
\`\`\`

Available imports:

${importsFor(font)
  .map(
    (entry) =>
      `- \`${entry.name}\` → family \`${entry.family}\` (weights ${entry.weights})`
  )
  .join("\n")}

No build step? Use the CDN stylesheet instead:

\`\`\`html
${cdnExample(font)}
\`\`\`

## Italic

${italicNote}

\`\`\`css
${italicExample(font)}
\`\`\`
${
  font.numbers
    ? `
## Myanmar numerals

${font.package} supports normal numbers by default. Import \`${font.package}/${font.numbers.stylesheet}\` and put "${font.numbers.family}" first in the font stack to render ASCII digits (123) as Myanmar numerals (၁၂၃):

\`\`\`css
@import "${font.package}/${font.numbers.stylesheet}";

${numbersExample(font)}
\`\`\`

The numbers family only has a 400 weight, so bold text will be synthesized.
`
    : ""
}
## Notes

- Use the exact family name "${font.name}" in font-family.
- Keep fallbacks after it, e.g. ${familyStack(font)}.
- Only the listed weights are available; other weights are browser-faked.
- License: code and CSS are MIT; font files are ${font.license.name} (${font.license.url}).

Please update the project's styles and components to use ${font.name} and verify the setup.`;
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timeout.current);
  }, []);

  function copy(text: string) {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopied(true);
        window.clearTimeout(timeout.current);
        timeout.current = window.setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => undefined);
  }

  return { copied, copy };
}

interface CodeBlockProps {
  code: string;
  filename: string;
}

function CodeBlock({ code, filename }: CodeBlockProps) {
  const { copied, copy } = useCopy();

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-secondary">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-3 py-1.5">
        <span className="font-mono text-xs text-muted">{filename}</span>
        <Button
          aria-label={copied ? "Copied" : "Copy code"}
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={() => copy(code)}
        >
          {copied ? (
            <IconCheck aria-hidden="true" className="text-success" size={16} />
          ) : (
            <IconCopy aria-hidden="true" size={16} />
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Section({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function CopyPromptButton({ prompt }: { prompt: string }) {
  const { copied, copy } = useCopy();

  return (
    <Button size="sm" variant="outline" onPress={() => copy(prompt)}>
      {copied ? (
        <IconCheck aria-hidden="true" className="text-success" size={16} />
      ) : (
        <IconCopy aria-hidden="true" size={16} />
      )}
      {copied ? "Copied" : "Copy prompt"}
    </Button>
  );
}

function DownloadFontsButton({ font }: { font: Font }) {
  const [status, setStatus] = useState<"idle" | "downloading" | "error">(
    "idle"
  );

  async function handleDownload() {
    setStatus("downloading");

    try {
      await downloadFont(font);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  const isLoading = status === "downloading";
  const label = isLoading
    ? "Downloading…"
    : status === "error"
      ? "Download failed"
      : font.faces.length > 1
        ? "Download fonts"
        : "Download font";

  return (
    <Button
      isDisabled={isLoading}
      size="sm"
      variant="primary"
      onPress={() => {
        void handleDownload();
      }}
    >
      {isLoading ? (
        <Spinner aria-hidden="true" size="sm" />
      ) : (
        <IconDownload aria-hidden="true" size={16} />
      )}
      {label}
    </Button>
  );
}

interface FontDetailsDialogProps {
  font: Font;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function FontDetailsDialog({
  font,
  isOpen,
  onOpenChange
}: FontDetailsDialogProps) {
  const { packageManager, selectPackageManager } = usePackageManager();

  return (
    <Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Container>
        <Modal.Dialog className="sm:max-w-2xl">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading style={{ fontFamily: `"${font.name}", sans-serif` }}>
              {font.name}
            </Modal.Heading>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-muted">
                {font.package} · v{font.version}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <DownloadFontsButton font={font} />
                <CopyPromptButton prompt={aiPrompt(font, packageManager)} />
                <Link
                  className="text-sm font-medium text-accent hover:underline"
                  href={font.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  View on npm
                  <Link.Icon />
                </Link>
              </div>
            </div>
          </Modal.Header>

          <Modal.Body className="flex flex-col gap-6">
            <Section title="Install">
              <ToggleButtonGroup
                aria-label="Package manager"
                className="gap-1"
                disallowEmptySelection
                isDetached
                selectedKeys={new Set([packageManager])}
                selectionMode="single"
                size="sm"
                onSelectionChange={(keys) => {
                  const [next] = keys;

                  if (next !== undefined) {
                    selectPackageManager(String(next));
                  }
                }}
              >
                {PACKAGE_MANAGERS.map((manager) => (
                  <ToggleButton
                    className="h-8 rounded-2xl px-3 text-xs"
                    id={manager.id}
                    key={manager.id}
                  >
                    {manager.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
              <CodeBlock
                code={`${installCommand(packageManager)} ${font.package}`}
                filename="Terminal"
              />
            </Section>

            <Section title="Font details">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs sm:grid-cols-3">
                {[
                  ["Style", fontStyleLabel(font.category)],
                  ["Styles", font.styles.map(titleCase).join(", ")],
                  ["Weights", font.weight.join(", ")],
                  ["Type", font.variable ? "Variable" : "Static"],
                  ["Font version", font.fontVersion],
                  ["Source", font.source],
                  ["Last updated", font.lastModified],
                  ["Package", `${font.package} v${font.version}`]
                ].map(([label, value]) => (
                  <div className="flex flex-col gap-0.5" key={label}>
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Use">
              <Tabs defaultSelectedKey="css">
                <Tabs.ListContainer>
                  <Tabs.List aria-label={`How to use ${font.name}`}>
                    <Tabs.Tab id="css">
                      CSS
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="js">
                      TS / JS
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="cdn">
                      CDN
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  </Tabs.List>
                </Tabs.ListContainer>

                <Tabs.Panel className="pt-4" id="css">
                  <CodeBlock code={cssExample(font)} filename="styles.css" />
                </Tabs.Panel>

                <Tabs.Panel className="flex flex-col gap-3 pt-4" id="js">
                  <CodeBlock code={jsExample(font)} filename="src/main.ts" />
                  <CodeBlock code={styleExample(font)} filename="style.css" />
                </Tabs.Panel>

                <Tabs.Panel className="pt-4" id="cdn">
                  <CodeBlock code={cdnExample(font)} filename="index.html" />
                </Tabs.Panel>
              </Tabs>
            </Section>

            <Section title="Italic">
              <p className="text-xs text-muted">
                {font.styles.includes("italic")
                  ? `${font.name} includes an italic face. Use it with font-style: italic.`
                  : `${font.name} has no italic face, so the browser synthesizes it. Add font-style: italic; where needed.`}
              </p>
              <CodeBlock code={italicExample(font)} filename="styles.css" />
            </Section>

            <Section title="Imports">
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-surface-secondary text-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium">Import</th>
                      <th className="px-3 py-2 font-medium">Family</th>
                      <th className="px-3 py-2 font-medium">Weights</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importsFor(font).map((entry) => (
                      <tr
                        className="border-t border-border/70"
                        key={entry.name}
                      >
                        <td className="px-3 py-2 font-mono">{entry.name}</td>
                        <td className="px-3 py-2">{entry.family}</td>
                        <td className="px-3 py-2 text-muted">
                          {entry.weights}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-muted">
                Other weights and italics are browser-faked.
              </p>
            </Section>

            {font.numbers ? (
              <Section title="Numbers">
                <p className="text-xs text-muted">
                  {font.package} already supports normal numbers.{" "}
                  <code className="font-mono">{font.numbers.stylesheet}</code>{" "}
                  is a separate family that turns ASCII digits (
                  <code className="font-mono">123</code>) into Myanmar numerals
                  (<code className="font-mono">၁၂၃</code>). The numbers family
                  must come first in the font stack. It has only a 400 weight,
                  so bold text will be faked.
                </p>
                <CodeBlock code={numbersExample(font)} filename="styles.css" />
              </Section>
            ) : null}

            <Section title="License">
              <p className="text-xs text-muted">
                Code and CSS: MIT. Font files:{" "}
                <a
                  className="text-accent hover:underline"
                  href={font.license.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {font.license.name}
                </a>
                . See{" "}
                <a
                  className="text-accent hover:underline"
                  href={`https://github.com/hypertant/fonts/blob/main/apps/${font.directory}/${font.license.file}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  {font.license.file}
                </a>
                .
              </p>
              <p className="text-xs text-muted">{font.license.attribution}</p>
            </Section>
          </Modal.Body>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
