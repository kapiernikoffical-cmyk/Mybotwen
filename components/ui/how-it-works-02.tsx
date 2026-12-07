import { MessagesSquare, ClipboardList, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessagesSquare,
    title: "Discovery",
    body: "လိုအပ်ချက်၊ အသုံးပြုသူနဲ့ workflow ကို အရင်ဆွေးနွေးတယ်။ Goal, users, and the real workflow come first.",
  },
  {
    icon: ClipboardList,
    title: "Scope & quote",
    body: "Function၊ ကြာချိန်နဲ့ ကုန်ကျစရိတ်ကို မစခင် သတ်မှတ်တယ်။ Features, timeline, and cost are agreed before work starts.",
  },
  {
    icon: Code2,
    title: "Build & test",
    body: "အဆင့်လိုက် ရေးပြီး လက်တွေ့အသုံးကို စမ်းသပ်တယ်။ Built in stages and checked against real use.",
  },
  {
    icon: Rocket,
    title: "Launch",
    body: "Source code လွှဲပေးပြီး launch ပြီးနောက် support ဆက်ပေးတယ်။ You receive the source, then support stays on.",
  },
];

export default function HowItWorks02() {
  return (
    <section id="process" className="scroll-mt-28 bg-background py-20 pb-32 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            How it works
          </span>
          <h2
            className="text-balance font-semibold tracking-tight"
            style={{
              fontSize: "clamp(1.85rem, 4vw, 2.75rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            ရှင်းတဲ့ အဆင့် ၄ ဆင့်
          </h2>
          <p className="text-sm text-muted-foreground">
            From the first conversation to a system you can run.
          </p>
        </div>

        <ol className="relative mt-14 flex flex-col gap-6 border-l border-dashed border-border pl-10 sm:pl-12">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-[3.65rem] top-1 grid size-9 place-items-center rounded-full border border-border bg-card font-mono text-xs font-semibold text-foreground shadow-sm shadow-black/5 sm:-left-[4.15rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 sm:p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-foreground/5 text-foreground">
                  <s.icon className="size-4" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{s.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
