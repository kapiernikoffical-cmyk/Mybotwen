"use client";

import * as React from "react";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const HEADLINE = "မေးလေ့ရှိတာတွေ";

const FAQS: readonly { id: string; q: string; a: string }[] = [
  {
    id: "item-1",
    q: "Project တစ်ခု ဘယ်လောက်ကြာပါသလဲ?",
    a: "Function နဲ့ scope ပေါ်မူတည်တယ်။ Discovery ပြီးရင် အဆင့်လိုက် timeline ပေးတယ်။ It depends on scope. After discovery you get a stage-by-stage timeline.",
  },
  {
    id: "item-2",
    q: "Source code ရပါသလား?",
    a: "ရတယ်။ Project ပြီးရင် source နဲ့ လိုအပ်တဲ့ မှတ်တမ်းကို လွှဲပေးတယ်။ Yes. The source and the notes you need are handed over at completion.",
  },
  {
    id: "item-3",
    q: "ဈေးနှုန်း ဘယ်လိုသတ်မှတ်ပါသလဲ?",
    a: "Function၊ ချိတ်ဆက်ရမယ့် service နဲ့ အလုပ်ပမာဏပေါ် အခြေခံတယ်။ စတင်မလုပ်ခင် quote ကို အတည်ပြုတယ်။ Pricing follows features, integrations, and workload, and is agreed first.",
  },
  {
    id: "item-4",
    q: "ရှိပြီးသား system ကို ပြင်ပေးနိုင်ပါသလား?",
    a: "စစ်ဆေးပြီး ပြင်ခြင်း၊ feature ထည့်ခြင်း၊ သို့မဟုတ် ပြန်တည်ဆောက်ဖို့ အကြံပေးနိုင်တယ်။ After a review: repair it, add to it, or recommend a rebuild.",
  },
  {
    id: "item-5",
    q: "ဘယ်လို ဆက်သွယ်ရမလဲ?",
    a: "Telegram @SilverXMM၊ TikTok @delsovibe၊ X @Silverxwkia၊ သို့မဟုတ် silverxmdev@gmail.com။",
  },
];

const EASE = "easeOut" as const;

const FaqBadge = ({
  className,
  ...props
}: React.ComponentProps<typeof Badge>) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
    >
      <Badge
        data-slot="faq-badge"
        variant="outline"
        className={cn(
          "rounded-full bg-card/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-sm",
          className,
        )}
        {...props}
      />
    </motion.div>
  );
};

interface FaqTitleProps extends Omit<React.ComponentProps<"h2">, "children"> {
  children: string;
}

const FaqTitle = ({ children, className, ...props }: FaqTitleProps) => {
  const reduce = useReducedMotion();
  const words = children.split(" ");
  const half = Math.floor(words.length / 2);

  return (
    <h2
      data-slot="faq-title"
      className={cn(
        "mx-auto max-w-3xl text-balance text-4xl font-medium leading-[1.04] tracking-tight sm:text-5xl",
        className,
      )}
      {...props}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className={cn(
            "me-[0.25em] inline-block",
            i < half ? "text-muted-foreground" : "text-foreground",
          )}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.08 }}
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
};

const FaqDescription = ({ className, ...props }: HTMLMotionProps<"p">) => {
  const reduce = useReducedMotion();
  return (
    <motion.p
      data-slot="faq-description"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
      className={cn(
        "mx-auto max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg",
        className,
      )}
      {...props}
    />
  );
};

interface FaqCardProps extends React.ComponentProps<typeof AccordionItem> {
  index?: number;
}

const FaqCard = ({ index = 0, className, ...props }: FaqCardProps) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: EASE, delay: index * 0.1 }}
    >
      <AccordionItem
        data-slot="faq-card"
        className={cn(
          "rounded-lg border border-border bg-card px-4 transition-colors last:border-b data-[state=open]:bg-muted/40 md:px-6",
          className,
        )}
        {...props}
      />
    </motion.div>
  );
};

const Faq06 = () => {
  return (
    <section id="faq" data-slot="faq" className="scroll-mt-28 bg-background py-16 md:py-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-10 flex flex-col items-center gap-5 text-center">
          <FaqBadge>FAQ</FaqBadge>
          <FaqTitle>{HEADLINE}</FaqTitle>
          <FaqDescription>
            Common questions before a project starts. Still stuck? Message @SilverXMM.
          </FaqDescription>
        </div>

        <Accordion
          type="single"
          collapsible
          data-slot="faq-list"
          className="flex flex-col gap-3"
        >
          {FAQS.map((item, i) => (
            <FaqCard key={item.id} value={item.id} index={i}>
              <AccordionTrigger className="gap-6 py-4 text-start text-base font-medium text-foreground hover:no-underline md:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">
                {item.a}
              </AccordionContent>
            </FaqCard>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { FaqBadge, FaqTitle, FaqDescription, FaqCard };

export default Faq06;
