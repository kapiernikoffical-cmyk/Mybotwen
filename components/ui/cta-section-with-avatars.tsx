"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Send, Star } from "lucide-react";
import { AvatarGroup } from "@/components/ui/cta-section-with-avatars-utils/avatar-group";
import { useLanguage } from "@/components/language";
import { StripeButton } from "@/components/ui/stripe-button";

interface Avatar {
  imageUrl: string;
  name: string;
}

interface CTASectionwithAvatarsProps {
  title?: string;
  description?: string;
  avatars?: Avatar[];
  className?: string;
  buttonLabel?: string;
  trustLabel?: string;
  href?: string;
}

const defaultAvatars: Avatar[] = [
  { imageUrl: "/portrait.jpg", name: "SILVERXM" },
];

const StarRating = ({ count = 5 }: { count?: number }) => (
  <div className="flex items-center justify-center gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 + i * 0.08, duration: 0.3, type: "spring" }}
      >
        <Star className="h-5 w-5 fill-zinc-200 text-zinc-200" />
      </motion.div>
    ))}
  </div>
);

export default function CTASectionwithAvatars({
  title,
  description,
  avatars = defaultAvatars,
  className,
  buttonLabel,
  trustLabel = "silverxmdev@gmail.com",
  href = "https://t.me/SilverXMM",
}: CTASectionwithAvatarsProps) {
  const { lang, t } = useLanguage();
  const mm = lang === "my";
  const heading = title ?? t.cta.title;
  const body = description ?? t.cta.description;
  const label = buttonLabel ?? t.cta.button;

  return (
    <section id="contact" className={cn("relative w-full scroll-mt-28 overflow-hidden bg-transparent py-24", className)}>
      <div className="mx-auto flex max-w-lg flex-col items-center gap-8 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={cn(
            "relative z-10 text-3xl font-bold text-zinc-100 md:text-4xl lg:text-5xl",
            mm && "mm",
          )}
        >
          {heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={cn("relative z-10 text-base text-zinc-400", mm && "mm")}
        >
          {body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-col items-center gap-3"
        >
          <AvatarGroup avatarUrls={avatars} />
          <StarRating count={5} />
          <p className="text-sm text-zinc-400">
            <a className="underline-offset-4 hover:underline" href={`mailto:${trustLabel}`}>
              {trustLabel}
            </a>
          </p>
          <p className="text-xs text-zinc-500">
            Telegram @SilverXMM · TikTok @delsovibe · X @Silverxwkia
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <StripeButton
            size="lg"
            onClick={() =>
              window.open(href, "_blank", "noopener,noreferrer")
            }
          >
            <span className="flex items-center gap-2">
              {label}
              <Send className="h-4 w-4" />
            </span>
          </StripeButton>
        </motion.div>
      </div>
    </section>
  );
}
