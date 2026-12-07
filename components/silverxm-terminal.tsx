import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal";

export function SilverTerminal() {
  return (
    <section id="session" className="scroll-mt-28 bg-background px-4 py-24 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Build session
        </p>
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Workflow ကနေ source handover အထိ
        </h2>
        <p className="max-w-lg text-sm text-muted-foreground sm:text-base">
          အော်ဒါ၊ admin နဲ့ payment ကို Telegram bot တစ်ခုထဲမှာ ချိတ်တယ်။
          ပြီးရင် source code ကို လွှဲပေးတယ်။
        </p>
        <Terminal className="mx-auto h-auto max-h-none text-left">
          <TypingAnimation>{"> silverxm init orders-bot"}</TypingAnimation>
          <AnimatedSpan className="text-green-500">✔ Mapped the order workflow.</AnimatedSpan>
          <AnimatedSpan className="text-green-500">✔ Auth and payments locked.</AnimatedSpan>
          <AnimatedSpan className="text-green-500">✔ Telegram bot connected.</AnimatedSpan>
          <AnimatedSpan className="text-green-500">✔ Mobile pages staged.</AnimatedSpan>
          <AnimatedSpan className="text-blue-500">
            <span>ℹ Handover</span>
            <span className="pl-2">- source, notes, launch support</span>
          </AnimatedSpan>
          <TypingAnimation className="text-muted-foreground">
            Ready. You own the code.
          </TypingAnimation>
        </Terminal>
      </div>
    </section>
  );
}
