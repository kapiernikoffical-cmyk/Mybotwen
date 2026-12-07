"use client";

import { Briefcase, Home, Route, Send } from "lucide-react";

import { LanguageButton, LanguageProvider, useLanguage } from "@/components/language";
import { SilverMark } from "@/components/silver-mark";
import { SilverTerminal } from "@/components/silverxm-terminal";
import CTASectionwithAvatars from "@/components/ui/cta-section-with-avatars";
import Faq06 from "@/components/ui/faq-06";
import Footer1 from "@/components/ui/footer-section-1";
import HowItWorks02 from "@/components/ui/how-it-works-02";
import { InteractiveHoverButton } from "@/components/ui/interactive-button";
import MessageThreadBlock from "@/components/ui/message-thread";
import { MotionGrid } from "@/components/ui/motion-grid";
import Separator02 from "@/components/ui/separator-02";
import { Feature108 } from "@/components/ui/shadcnblocks-com-feature108";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { XRayLensHero } from "@/components/ui/xraylenshero";
import { cn } from "@/lib/utils";

const icons = [Home, Briefcase, Route, Send];

function Site() {
  const { lang, t } = useLanguage();
  const mm = lang === "my";

  return (
    <div className="relative min-h-svh">
      <MotionGrid
        speed="32s"
        opacity={0.16}
        direction="right"
        lineColor="212, 212, 216"
        lineWidth="1px"
        gridSpacing="28px"
        backgroundColor="#090b10"
        enableGlow
        className="pointer-events-none fixed inset-0 z-0 h-svh w-full"
      />
      <main className="relative z-10">
        <SilverMark
          showWord={false}
          className="fixed top-4 left-4 z-50 sm:top-6 sm:left-6"
        />
        <LanguageButton />
        <div className="fixed top-5 left-16 z-50 hidden sm:block">
          <a href="#home" className="text-[11px] font-semibold tracking-[0.32em]">
            SILVERXM
          </a>
        </div>
        <NavBar
          labelClassName={mm ? "mm" : undefined}
          items={t.nav.map((item, index) => ({
            name: item.name,
            url: item.url,
            icon: icons[index],
          }))}
        />
        <XRayLensHero
          eyebrow={
            <span className={cn("inline-flex items-center gap-2", mm && "mm")}>
              <img
                src="/portrait.jpg"
                alt=""
                className="size-4 rounded-full object-cover object-[center_22%]"
              />
              {t.hero.eyebrow}
            </span>
          }
          title={t.hero.title}
          hiddenTitle={t.hero.hidden}
          description={t.hero.description}
          hint={t.hero.hint}
          className={mm ? "[&_p]:mm" : undefined}
          primaryCta={{ label: t.hero.primary, href: "https://t.me/SilverXMM" }}
          secondaryCta={{ label: t.hero.secondary, href: "#services" }}
        />
        <SilverTerminal />
        <MessageThreadBlock />
        <Feature108 />
        <Separator02 />
        <CTASectionwithAvatars />
        <HowItWorks02 />
        <Faq06 />
        <section className="flex justify-center bg-transparent px-6 pt-4 pb-28 sm:pb-16">
          <InteractiveHoverButton
            text={t.button}
            className={mm ? "mm" : undefined}
            onClick={() =>
              window.open("https://t.me/SilverXMM", "_blank", "noopener,noreferrer")
            }
          />
        </section>
        <Footer1 />
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  );
}
