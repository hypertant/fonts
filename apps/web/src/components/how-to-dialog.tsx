import { Button, Modal, Tabs, useOverlayState } from "@heroui/react";
import {
  IconCheck,
  IconCopy,
  IconHelpCircle
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

const FONT_FAMILY = '"Pyidaungsu", sans-serif';
const EXAMPLE_TEXT =
  "သီဟိုဠ်မှ ဉာဏ်ကြီးရှင်သည် အာယုဝဍ္ဎနဆေးညွှန်းစာကို ဇလွန်ဈေးဘေး ဗာဒံပင်ထက် အဓိဋ္ဌာန်လျက် ဂဃနဏဖတ်ခဲ့သည်။";

const CSS_EXAMPLE = `@import "@hypertant/pyidaungsu";

body {
  font-family: "Pyidaungsu", sans-serif;
}`;

const JS_EXAMPLE = `import "@hypertant/pyidaungsu";

document.body.style.fontFamily = '"Pyidaungsu", sans-serif';`;

const CDN_EXAMPLE = `<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@hypertant/pyidaungsu@0.1.0/src/index.css"
/>

<style>
  body {
    font-family: "Pyidaungsu", sans-serif;
  }
</style>`;

const INSTALL_COMMAND = "npm install @hypertant/pyidaungsu";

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

export function HowToDialog() {
  const state = useOverlayState();

  return (
    <>
      <Button size="sm" variant="ghost" className="text-accent" onPress={state.open}>
        How to
      </Button>

      <Modal.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>How to use the fonts</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="flex flex-col gap-5">
              <p className="text-sm text-muted">
                Every font is published as an npm package. Install it once, then
                use the family name in your styles. Pyidaungsu is shown below as
                the example.
              </p>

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

                <Tabs.Panel className="flex flex-col gap-3 pt-4" id="css">
                  <p className="text-sm text-muted">
                    Import the package from your CSS entry file. Bundlers such
                    as Vite resolve the package for you.
                  </p>
                  <CodeBlock code={INSTALL_COMMAND} filename="Terminal" />
                  <CodeBlock code={CSS_EXAMPLE} filename="styles.css" />
                </Tabs.Panel>

                <Tabs.Panel className="flex flex-col gap-3 pt-4" id="js">
                  <p className="text-sm text-muted">
                    Import the stylesheet once from your app entry file, then
                    apply the family through an inline style.
                  </p>
                  <CodeBlock code={INSTALL_COMMAND} filename="Terminal" />
                  <CodeBlock code={JS_EXAMPLE} filename="src/main.ts" />
                </Tabs.Panel>

                <Tabs.Panel className="flex flex-col gap-3 pt-4" id="cdn">
                  <p className="text-sm text-muted">
                    No install or build step. Load the stylesheet from jsDelivr
                    and set the family in your page.
                  </p>
                  <CodeBlock code={CDN_EXAMPLE} filename="index.html" />
                </Tabs.Panel>
              </Tabs>

              <section className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4">
                <span className="text-xs font-medium text-muted">
                  Pyidaungsu preview
                </span>
                <p
                  className="text-lg leading-loose"
                  style={{ fontFamily: FONT_FAMILY }}
                >
                  {EXAMPLE_TEXT}
                </p>
              </section>

              <p className="flex items-start gap-2 text-xs text-muted">
                <IconHelpCircle
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                  size={14}
                />
                <span>
                  Pyidaungsu includes regular (400) and bold (700). Use the{" "}
                  <code className="font-mono">/400.css</code> or{" "}
                  <code className="font-mono">/700.css</code> import to load a
                  single weight.
                </span>
              </p>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
