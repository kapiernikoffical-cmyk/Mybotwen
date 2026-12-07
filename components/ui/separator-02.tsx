"use client";

import { useLanguage } from "@/components/language";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const VerticalDemo = () => {
  const { lang, t } = useLanguage();
  const mm = lang === "my";

  return (
    <section className="bg-transparent px-6 py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          SILVERXM
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-center text-sm sm:gap-8">
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-medium">01</span>
            <span className="text-xs font-medium uppercase text-muted-foreground">
              Contact
            </span>
          </div>
          <Separator orientation="vertical" className="h-12" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-medium">100%</span>
            <span className="text-xs font-medium uppercase text-muted-foreground">
              Source
            </span>
          </div>
          <Separator orientation="vertical" className="h-12" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-lg font-medium">MM/EN</span>
            <span className="text-xs font-medium uppercase text-muted-foreground">
              Language
            </span>
          </div>
        </div>
        <p className={cn("max-w-md text-sm text-muted-foreground", mm && "mm")}>{t.stats}</p>
      </div>
    </section>
  );
};

export default VerticalDemo;
