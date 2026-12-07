"use client";

import { MessagesSquare, ClipboardList, Code2, Rocket } from "lucide-react";

import { useLanguage } from "@/components/language";
import { cn } from "@/lib/utils";

const icons = [MessagesSquare, ClipboardList, Code2, Rocket];

export default function HowItWorks02() {
  const { lang, t } = useLanguage();
  const mm = lang === "my";

  return (
    <section id="process" className="scroll-mt-28 bg-transparent py-20 pb-32 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {t.process.kicker}
          </span>
          <h2
            className={cn("text-balance font-semibold", mm && "mm")}
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            {t.process.title}
          </h2>
          <p className={cn("text-sm text-muted-foreground", mm && "mm")}>
            {t.process.lead}
          </p>
        </div>

        <ol className="relative mt-14 flex flex-col gap-6 border-l border-dashed border-border pl-10 sm:pl-12">
          {t.process.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.title} className="relative">
                <span className="absolute -left-[3.65rem] top-1 grid size-9 place-items-center rounded-full border border-border bg-card font-mono text-xs font-semibold text-foreground shadow-sm shadow-black/5 sm:-left-[4.15rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 sm:p-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-foreground/5 text-foreground">
                    <Icon className="size-4" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className={cn("text-sm text-muted-foreground", mm && "mm")}>{step.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
