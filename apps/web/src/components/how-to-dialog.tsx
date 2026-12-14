import { Button, Modal, Tabs, useOverlayState } from "@heroui/react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

const CSS_EXAMPLE = `@import "@hypertant/pyidaungsu";

body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}`;

const JS_EXAMPLE = `import "@hypertant/pyidaungsu";
import "./style.css";`;

const STYLE_EXAMPLE = `body {
  font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
}`;

const CDN_EXAMPLE = `<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@hypertant/pyidaungsu@0.1.0/src/index.css"
/>

<style>
  body {
    font-family: "Pyidaungsu", "Myanmar Text", sans-serif;
  }
</style>`;

const NUMBERS_EXAMPLE = `.burmese-numbers {
  font-family: "Pyidaungsu Numbers", "Pyidaungsu", sans-serif;
}`;

const INSTALL_COMMAND = "npm install @hypertant/pyidaungsu";

const IMPORTS = [
  {
    name: "@hypertant/pyidaungsu",
    family: "Pyidaungsu",
    weights: "400, 700"
  },
  {
    name: "@hypertant/pyidaungsu/400.css",
    family: "Pyidaungsu",
    weights: "400"
  },
  {
    name: "@hypertant/pyidaungsu/700.css",
    family: "Pyidaungsu",
    weights: "700"
  },
  {
    name: "@hypertant/pyidaungsu/numbers.css",
    family: "Pyidaungsu Numbers",
    weights: "400"
  }
] as const;

interface CodeBlockProps {
  code: string;
  filename: string;
}

function CodeBlock({ code, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timeout.current);
  }, []);

  function copyCode() {
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        setCopied(true);
        window.clearTimeout(timeout.current);
        timeout.current = window.setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => undefined);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-secondary">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-3 py-1.5">
        <span className="font-mono text-xs text-muted">{filename}</span>
        <Button
          aria-label={copied ? "Copied" : "Copy code"}
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={copyCode}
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

export function HowToDialog() {
  const state = useOverlayState();

  return (
    <>
      <Button
        className="text-accent"
        size="sm"
        variant="ghost"
        onPress={state.open}
      >
        How to
      </Button>

      <Modal.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>How to use the fonts</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="flex flex-col gap-6">
              <Section title="Install">
                <CodeBlock code={INSTALL_COMMAND} filename="Terminal" />
              </Section>

              <Section title="Use">
                <Tabs defaultSelectedKey="css">
                  <Tabs.ListContainer>
                    <Tabs.List aria-label="Font setup method">
                      <Tabs.Tab id="css">
                        CSS
                        <Tabs.Indicator />
                      </Tabs.Tab>
                      <Tabs.Tab id="js">
                        TypeScript / JavaScript
                        <Tabs.Indicator />
                      </Tabs.Tab>
                      <Tabs.Tab id="cdn">
                        CDN
                        <Tabs.Indicator />
                      </Tabs.Tab>
                    </Tabs.List>
                  </Tabs.ListContainer>

                  <Tabs.Panel className="pt-4" id="css">
                    <CodeBlock code={CSS_EXAMPLE} filename="styles.css" />
                  </Tabs.Panel>

                  <Tabs.Panel className="flex flex-col gap-3 pt-4" id="js">
                    <CodeBlock code={JS_EXAMPLE} filename="src/main.ts" />
                    <CodeBlock code={STYLE_EXAMPLE} filename="style.css" />
                  </Tabs.Panel>

                  <Tabs.Panel className="pt-4" id="cdn">
                    <CodeBlock code={CDN_EXAMPLE} filename="index.html" />
                  </Tabs.Panel>
                </Tabs>

                <p className="text-xs text-muted">Use one method, not both.</p>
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
                      {IMPORTS.map((entry) => (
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
                  @hypertant/pyidaungsu loads regular (400) and bold (700).
                  There is no variable or italic font. The browser will fake
                  other weights and italics.
                </p>
              </Section>

              <Section title="Numbers">
                <p className="text-xs text-muted">
                  @hypertant/pyidaungsu already supports normal numbers.{" "}
                  <code className="font-mono">numbers.css</code> is a separate
                  family that turns ASCII digits (
                  <code className="font-mono">123</code>) into Myanmar numerals
                  (<code className="font-mono">၁၂၃</code>).
                </p>
                <CodeBlock code={NUMBERS_EXAMPLE} filename="styles.css" />
              </Section>

              <Section title="License">
                <p className="text-xs text-muted">
                  Code and CSS: MIT. Font files: SIL Open Font License 1.1. See{" "}
                  <a
                    className="text-accent hover:underline"
                    href="https://github.com/hypertant/fonts/blob/main/apps/pyidaungsu/OFL.txt"
                    rel="noreferrer"
                    target="_blank"
                  >
                    OFL.txt
                  </a>
                  .
                </p>
              </Section>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
