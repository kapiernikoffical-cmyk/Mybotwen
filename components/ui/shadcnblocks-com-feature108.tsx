"use client";

import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { Bot, Globe, Smartphone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TabContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
}

interface Tab {
  value: string;
  icon: ReactNode;
  label: string;
  content: TabContent;
}

interface Feature108Props {
  badge?: string;
  heading?: string;
  description?: string;
  tabs?: Tab[];
}

const Feature108 = ({
  badge = "SILVERXM",
  heading = "လုပ်ငန်းလမ်းကြောင်းအတိုင်း တည်ဆောက်တယ်",
  description = "အသင့်ပုံစံကို အတင်းမထည့်ဘူး။ App၊ website နဲ့ Telegram bot ကို လက်ရှိ workflow နဲ့ကိုက်အောင် ရေးတယ်။",
  tabs = [
    {
      value: "tab-1",
      icon: <Smartphone className="h-auto w-4 shrink-0" />,
      label: "Android App",
      content: {
        badge: "Mobile",
        title: "အရောင်း၊ အော်ဒါ၊ စာရင်းကို ဖုန်းပေါ်မှာ။",
        description:
          "Sales, orders, records, and customer service in an app people can actually use on a phone.",
        buttonText: "Telegram မှာ ပြောမယ်",
        imageSrc:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Phone showing a mobile app",
      },
    },
    {
      value: "tab-2",
      icon: <Globe className="h-auto w-4 shrink-0" />,
      label: "Website",
      content: {
        badge: "Mobile-first",
        title: "မြန်ပြီး brand ကို ယုံကြည်စေမယ့် site။",
        description:
          "Fast pages, a clear offer, and a layout that still works on the phones most people in Myanmar use.",
        buttonText: "Telegram မှာ ပြောမယ်",
        imageSrc:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Laptop with a website dashboard",
      },
    },
    {
      value: "tab-3",
      icon: <Bot className="h-auto w-4 shrink-0" />,
      label: "Telegram Bot",
      content: {
        badge: "Automation",
        title: "အော်ဒါ၊ admin နဲ့ အကြောင်းကြားချက်။",
        description:
          "Bots that take orders, keep records, notify an admin, and connect payment without a messy extra tool.",
        buttonText: "Telegram မှာ ပြောမယ်",
        imageSrc:
          "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Person using a messaging app on a phone",
      },
    },
  ],
}: Feature108Props) => {
  return (
    <section id="services" className="scroll-mt-28 py-28 pb-36 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline">{badge}</Badge>
          <h2 lang="my" className="mm max-w-2xl text-3xl font-semibold md:text-4xl">
            {heading}
          </h2>
          <p lang="my" className="mm max-w-xl text-muted-foreground">{description}</p>
        </div>
        <Tabs defaultValue={tabs[0].value} className="mt-8">
          <TabsList className="container flex flex-col items-center justify-center gap-4 sm:flex-row md:gap-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground data-[state=active]:bg-muted data-[state=active]:text-primary"
              >
                {tab.icon} {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mx-auto mt-8 max-w-screen-xl rounded-2xl bg-muted/70 p-6 lg:p-16">
            {tabs.map((tab) => (
              <TabsContent
                key={tab.value}
                value={tab.value}
                className="grid place-items-center gap-20 lg:grid-cols-2 lg:gap-10"
              >
                <div className="flex flex-col gap-5">
                  <Badge variant="outline" className="w-fit bg-background">
                    {tab.content.badge}
                  </Badge>
                  <h3 lang="my" className="mm text-3xl font-semibold lg:text-5xl">
                    {tab.content.title}
                  </h3>
                  <p lang="my" className="mm text-muted-foreground lg:text-lg">
                    {tab.content.description}
                  </p>
                  <Button asChild className="mt-2.5 w-fit gap-2" size="lg">
                    <a
                      href="https://t.me/SilverXMM"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {tab.content.buttonText}
                    </a>
                  </Button>
                </div>
                <img
                  src={tab.content.imageSrc}
                  alt={tab.content.imageAlt}
                  className="w-full rounded-xl object-cover"
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export { Feature108 };
