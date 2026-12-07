import { Mail } from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  {
    href: "https://t.me/SilverXMM",
    label: "Telegram @SilverXMM",
    icon: TelegramIcon,
  },
  {
    href: "https://www.tiktok.com/@delsovibe",
    label: "TikTok @delsovibe",
    icon: TikTokIcon,
  },
  {
    href: "https://x.com/Silverxwkia",
    label: "X @Silverxwkia",
    icon: XIcon,
  },
  {
    href: "mailto:silverxmdev@gmail.com",
    label: "silverxmdev@gmail.com",
    icon: Mail,
  },
];

export function SocialCloud({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map((link) => {
        const Icon = link.icon;
        const external = link.href.startsWith("http");
        return (
          <a
            key={link.href}
            href={link.href}
            aria-label={link.label}
            title={link.label}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="grid size-10 place-items-center rounded-full border border-foreground/15 transition-colors hover:bg-accent"
          >
            <Icon className="size-4" />
          </a>
        );
      })}
    </div>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M21.6 4.3 2.9 11.5c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.8c.2.7.1.9.8.9.5 0 .7-.2 1-.5l2.7-2.6 5.6 4.1c1 .6 1.8.3 2-1l3.6-16.2c.4-1.5-.6-2.2-1.6-1.7ZM8.7 14.2l9.8-6.2c.5-.3.9-.1.5.2l-8.4 7.6-.3 3.4-1.6-5z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14.5 3c.4 2.4 1.8 4.1 4.1 4.4v2.5c-1.4 0-2.7-.4-4-1.2v6.5c0 4.6-3.5 7.3-7 6.2-2.2-.7-3.6-2.6-3.5-4.9.2-2.6 2.4-4.6 5-4.6.4 0 .8 0 1.2.1v2.7c-.3-.1-.7-.2-1.1-.2-1.4 0-2.5 1.1-2.5 2.5s1.2 2.5 2.6 2.4c1.5-.1 2.5-1.2 2.5-2.8V3h2.2z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14.7 10.3 22.2 2h-1.8l-6.5 7.2L8.7 2H2.2l7.9 11.1L2.2 22h1.8l6.9-7.7L15.3 22h6.5l-7.1-11.7Zm-2.4 2.7-.8-1.1L4.7 3.5h2.7l5.1 7.1.8 1.1 6.7 9.3h-2.7l-5.1-7z" />
    </svg>
  );
}
