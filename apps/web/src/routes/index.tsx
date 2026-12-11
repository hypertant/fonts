import { createFileRoute } from "@tanstack/react-router";

const DEFAULT_PREVIEW = "သင်္ကြန်ဟူသော ဝေါဟာရသည် သင်္ကန္တခေါ် ပါဠိဘာသာ၊ သင်္ကြန္တခေါ် သက္ကတဘာသာမှ သက်ဆင်းလာသော ဝေါဟာရဖြစ်သည်။ သင်္ကန္တ၊ သင်္ကြန္တဟူသည် ကူးပြောင်းခြင်းဟု အနက်အဓိပ္ပာယ်ရသည်။ တပေါင်းလတွင် မြန်မာနှစ် တစ်နှစ်ကုန်ဆုံးကာ နှစ်ဟောင်းကုန်၍ တန်ခူးလတွင် နှစ်သစ်ကြုံရသောကာလ၊ နှစ်သစ်ကူးပြောင်းသောကာလဟု ဆိုလိုရင်းဖြစ်သည်။"

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>

      <h2>License</h2>
      <p>
        Repository code uses the MIT license. Font files use the SIL Open Font
        License 1.1.
      </p>

      <p className="note">
        Built by <a href="https://github.com/sithu-khant">Sithu Khant</a> at{" "}
        <a href="https://hypertant.com">Hypertant</a>.
      </p>
    </main>
  );
}
