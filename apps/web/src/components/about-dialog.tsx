import { Button, Link, Modal, Tooltip, useOverlayState } from "@heroui/react";
import { IconInfoCircle } from "@tabler/icons-react";

const INSPIRATIONS = [
  {
    name: "Placeholder inspiration",
    url: "https://example.com"
  },
  {
    name: "Another placeholder",
    url: "https://example.com"
  }
] as const;

export function AboutDialog() {
  const state = useOverlayState();

  return (
    <>
      <Tooltip delay={0}>
        <Button
          aria-label="About this site"
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={state.open}
        >
          <IconInfoCircle aria-hidden="true" size={18} />
        </Button>
        <Tooltip.Content>Info</Tooltip.Content>
      </Tooltip>

      <Modal.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-lg">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>About this site</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="flex flex-col gap-6">
              <div style={{ fontFamily: '"Pyidaungsu", sans-serif' }}>

              ကျွန်တော်တို့ Hypertant ကနေပြီး ဒီ website ကို develop လုပ်ရတဲ့ ရည်ရွယ်ချက်ကတော့
              </div>
              <section className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold">Inspirations</h3>
                </div>

                <ul className="flex flex-col gap-2">
                  {INSPIRATIONS.map((inspiration) => (
                    <Link
                      className="text-sm font-medium text-accent hover:underline"
                      href={inspiration.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {inspiration.name}
                      <Link.Icon />
                    </Link>
                  ))}
                </ul>
              </section>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
