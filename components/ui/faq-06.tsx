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
import { useLanguage } from "@/components/language";
import { Badge } from "@/components/ui/badge";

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
  return (
    <h2
      data-slot="faq-title"
      className={cn(
        "mx-auto max-w-3xl text-4xl font-medium text-foreground sm:text-5xl",
        className,
      )}
      {...props}
    >
      {children}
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
  const { lang, t } = useLanguage();
  const mm = lang === "my";

  return (
    <section id="faq" data-slot="faq" className="scroll-mt-28 bg-transparent py-16 md:py-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-10 flex flex-col items-center gap-5 text-center">
          <FaqBadge>{t.faq.badge}</FaqBadge>
          <FaqTitle className={mm ? "mm" : undefined}>{t.faq.title}</FaqTitle>
          <FaqDescription className={mm ? "mm" : undefined}>{t.faq.lead}</FaqDescription>
        </div>

        <Accordion
          type="single"
          collapsible
          data-slot="faq-list"
          className="flex flex-col gap-3"
        >
          {t.faq.items.map((item, i) => (
            <FaqCard key={item.id} value={item.id} index={i}>
              <AccordionTrigger
                className={cn(
                  "gap-6 py-4 text-start text-base font-medium text-foreground hover:no-underline md:text-lg",
                  mm && "mm",
                )}
              >
                {item.q}
              </AccordionTrigger>
              <AccordionContent
                className={cn("pb-5 text-base text-muted-foreground", mm && "mm")}
              >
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
