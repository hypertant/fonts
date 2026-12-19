import { Button, Link, Modal, Tooltip, useOverlayState } from "@heroui/react";
import { IconInfoCircle } from "@tabler/icons-react";

const INSPIRATIONS = [
  {
    name: "Google Fonts",
    url: "https://fonts.google.com"
  },
  {
    name: "Saturngod Fonts",
    url: "https://font.saturngod.net"
  },
  {
    name: "Myanmar Font Hub",
    url: "https://mmfontshub.app"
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
              <div
                className="text-sm leading-relaxed text-muted"
                lang="my"
                style={{
                  fontFamily: '"Pyidaungsu", "Myanmar Text", sans-serif'
                }}
              >
                ကျွန်တော်တို့ Hypertant ကနေ ဒီ website ကို develop လုပ်ရတဲ့ ရည်ရွယ်ချက်ကတော့ မြန်မာ
                Unicode ဖောင့်တွေကို npm package အနေနဲ့ အလွယ်တကူ install လုပ်ပြီး website
                တွေမှာ သုံးနိုင်အောင်ပါ။ npm package အပြင် CDN request အနေနဲ့ပါ အလွယ်တစ်ကူ
                သုံးလို့ရပါမယ်။ Font weights တွေကိုပါ လွယ်လင့်တကူ ရွေးချယ်ပြီး ကိုယ် သုံးချင်တာ
                အသုံးပြုနိုင်မှာပါ။
                <br />
                <br />
                ကျွန်တော်တို့ local မှာ Google Fonts လိုမျိုး စနစ်တစ်ကျနဲ့ သေသေချာချာ လုပ်ထားတဲ့
                အခုလို website မျိုး တစ်ခု ရှိစေချင်ပါတယ်။ အခြား developers တွေ လုပ်ထားတဲ့
                website တွေကိုလဲ inspired ယူပြီး အခု ဒီ website ကို သေသေချာချာလေး
                လုပ်ထားပါတယ်။
                <br />
                <br />
                အဓိက ရည်ရွယ်ချက်ကတော့ ဒီ local က website တွေ၊ အထူးသဖြင့် vibe coding လုပ်ထားတဲ့
                site တွေရဲ့ မြန်မာ font တွေက default font တွေ ဖြစ်တဲ့အတွက် ကြည့်ရတာ တော်တော်
                ဆိုးပါတယ်။ အခုလို လုပ်ထားတဲ့အတွက် ကိုယ်ကိုယ်တိုင် မလုပ်ချင်ရင်တောင် AI ကို ယူသုံးခိုင်းလိုက်ပါ။
                Developer များ အနေဖြင့်လဲ အခု website ကို standard ထားပြီး လက်ခံ
                အသုံးပြုစေချင်ပါတယ်။ မူရင်း font designer တွေရဲ့ license ကို respect နဲ့
                credit အပြည့်အဝလဲ ပေးထားပါတယ်။
                <br />
                <br />
                လက်ရှိမှာ ကျွန်တော်တို့ ရှာတွေ့သမျှ font တော်တော်များများ ထည့်ထားပါတယ်။ font အသစ်
                ထည့်ချင်တယ်ဆိုရင်တော့ GitHub မှာ Issue ဖွင့်တာဖြစ်ဖြစ်၊ ကျွန်တော့်တို့ကို email က
                ဆက်သွယ်တာဖြစ်ဖြစ်၊ အဆင်ပြေတဲ့ social ကနေ ဆက်သွယ်လို့ ရပါတယ်ခင်ဗျာ။
                <br />
                <br />
                မှတ်ချက်။ ။ကျွန်တော်တို့ရဲ့ Website မှာ Paid fonts တွေ၊ Distribution လုပ်လို့မရတဲ့
                Font တွေ <strong className="text-danger">လုံးဝ</strong>{" "}
                မတင်ထားပါဘူးခင်ဗျာ။ ပယ်ဖျက်ချင်တဲ့ font ပါရင်လဲ ဖြုတ်ချပေးပါမည်။
              </div>
              <section className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold">Inspirations</h3>
                </div>

                <ul className="flex flex-col gap-2">
                  {INSPIRATIONS.map((inspiration) => (
                    <li key={inspiration.name}>
                      <Link
                        className="text-sm font-medium text-accent hover:underline"
                        href={inspiration.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {inspiration.name}
                        <Link.Icon />
                      </Link>
                    </li>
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
