"use client";

import { Briefcase, Home, Route, Send } from "lucide-react";

import { SilverMark } from "@/components/silver-mark";
import { SilverTerminal } from "@/components/silverxm-terminal";
import CTASectionwithAvatars from "@/components/ui/cta-section-with-avatars";
import Faq06 from "@/components/ui/faq-06";
import Footer1 from "@/components/ui/footer-section-1";
import HowItWorks02 from "@/components/ui/how-it-works-02";
import { InteractiveHoverButton } from "@/components/ui/interactive-button";
import MessageThreadBlock from "@/components/ui/message-thread";
import Separator02 from "@/components/ui/separator-02";
import { Feature108 } from "@/components/ui/shadcnblocks-com-feature108";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { XRayLensHero } from "@/components/ui/xraylenshero";

const navItems = [
  { name: "Home", url: "#home", icon: Home },
  { name: "Services", url: "#services", icon: Briefcase },
  { name: "Process", url: "#process", icon: Route },
  { name: "Contact", url: "#contact", icon: Send },
];

export default function HomePage() {
  return (
    <main>
      <SilverMark
        showWord={false}
        className="fixed top-4 left-4 z-50 sm:top-6 sm:left-6"
      />
      <div className="fixed top-5 left-16 z-50 hidden sm:block">
        <a href="#home" className="text-[11px] font-semibold tracking-[0.32em]">
          SILVERXM
        </a>
      </div>
      <NavBar items={navItems} />
      <XRayLensHero
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <img
              src="/portrait.jpg"
              alt=""
              className="size-4 rounded-full object-cover object-[center_22%]"
            />
            Cybersecurity & development
          </span>
        }
        title="Products that work."
        hiddenTitle="Products that last."
        description="App၊ website နဲ့ Telegram bot ကို လုပ်ငန်းလမ်းကြောင်းအတိုင်း တည်ဆောက်တယ်။ Source code က မင်းပိုင်။"
        primaryCta={{ label: "Telegram", href: "https://t.me/SilverXMM" }}
        secondaryCta={{ label: "Services", href: "#services" }}
      />
      <SilverTerminal />
      <MessageThreadBlock />
      <Feature108 />
      <Separator02 />
      <CTASectionwithAvatars />
      <HowItWorks02 />
      <Faq06 />
      <section className="flex justify-center bg-background px-6 pt-4 pb-28 sm:pb-16">
        <InteractiveHoverButton
          text="Start on Telegram"
          onClick={() =>
            window.open("https://t.me/SilverXMM", "_blank", "noopener,noreferrer")
          }
        />
      </section>
      <Footer1 />
    </main>
  );
}
