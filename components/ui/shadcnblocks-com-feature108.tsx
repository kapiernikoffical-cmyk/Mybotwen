"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { Bot, Globe, Smartphone } from "lucide-react";

import { useLanguage } from "@/components/language";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { serviceImages } from "@/lib/copy";
import { cn } from "@/lib/utils";

const icons = [
  <Smartphone key="app" className="h-auto w-4 shrink-0" />,
  <Globe key="web" className="h-auto w-4 shrink-0" />,
  <Bot key="bot" className="h-auto w-4 shrink-0" />,
];

const Feature108 = () => {
  const { lang, t } = useLanguage();
  const mm = lang === "my";
  const tabs = t.services.tabs.map((tab, index) => ({
    value: `tab-${index + 1}`,
    icon: icons[index],
    label: tab.label,
    content: {
      badge: tab.badge,
      title: tab.title,
      description: tab.description,
      buttonText: t.services.talk,
      imageSrc: serviceImages[index].src,
      imageAlt: serviceImages[index].alt,
    },
  }));

  return (
    <section id="services" className="scroll-mt-28 bg-transparent py-28 pb-36 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline">{t.services.badge}</Badge>
          <h2 className={cn("max-w-2xl text-3xl font-semibold md:text-4xl", mm && "mm")}>
            {t.services.heading}
          </h2>
          <p className={cn("max-w-xl text-muted-foreground", mm && "mm")}>
            {t.services.description}
          </p>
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
                  <h3 className={cn("text-3xl font-semibold lg:text-5xl", mm && "mm")}>
                    {tab.content.title}
                  </h3>
                  <p className={cn("text-muted-foreground lg:text-lg", mm && "mm")}>
                    {tab.content.description}
                  </p>
                  <Button asChild className="mt-2.5 w-fit gap-2" size="lg">
                    <a
                      href="https://t.me/SilverXMM"
                      target="_blank"
                      rel="noopener noreferrer"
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
