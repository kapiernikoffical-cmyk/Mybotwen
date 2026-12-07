export type Lang = "en" | "my";

const services = {
  images: [
    {
      src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80",
      alt: "Phone showing a mobile app",
    },
    {
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
      alt: "Laptop with a website dashboard",
    },
    {
      src: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1400&q=80",
      alt: "Person using a messaging app on a phone",
    },
  ],
};

export const copy = {
  en: {
    langButton: "မြန်မာ",
    nav: [
      { name: "Home", url: "#home" },
      { name: "Services", url: "#services" },
      { name: "Process", url: "#process" },
      { name: "Contact", url: "#contact" },
    ],
    hero: {
      eyebrow: "Cybersecurity & development",
      title: "Products that work.",
      hidden: "Products that last.",
      description:
        "Apps, websites, and Telegram bots built around the way the business actually runs. You keep the source.",
      primary: "Telegram",
      secondary: "Services",
      hint: "Move across the headline.",
    },
    terminal: {
      kicker: "Build session",
      title: "From the workflow to the source handover",
      body: "Orders, admin, and payment sit in one Telegram bot. The source is handed over when it is done.",
    },
    chat: {
      label: "Order bot",
      replay: "Replay",
      system: "Conversation with SILVERXM",
      user1: "I need a Telegram bot that takes orders and keeps them organized.",
      reason:
        "Start from the shop's real order path: who receives it, how payment is confirmed, and what the admin must see. Don't invent a dashboard they won't use.",
      first: [
        "The bot can take the order in Telegram, record it, and notify the admin.",
        "We'll map who takes the order, how payment is confirmed, and what the admin needs to see. You keep the source when it's done.",
      ],
      source: "Four-step build",
      user2: "Can you review the security before launch?",
      streamed: [
        "Yes. Before launch I review auth, admin access, and how payment messages are handled.",
        "Then you get the source, a short handover, and a direct line if something needs a fix.",
        "Message @SilverXMM and tell me the workflow you have today.",
      ].join("\n\n"),
    },
    services: {
      badge: "SILVERXM",
      heading: "Built around the workflow you already use",
      description:
        "No forced template. The app, website, and Telegram bot are written to fit the current workflow.",
      talk: "Talk on Telegram",
      tabs: [
        {
          label: "Android App",
          badge: "Mobile",
          title: "Sales, orders, and records on the phone.",
          description:
            "Sales, orders, records, and customer service in an app people can actually use on a phone.",
        },
        {
          label: "Website",
          badge: "Mobile-first",
          title: "A fast site that makes the brand believable.",
          description:
            "Fast pages, a clear offer, and a layout that still works on the phones most people in Myanmar use.",
        },
        {
          label: "Telegram Bot",
          badge: "Automation",
          title: "Orders, admin, and notifications.",
          description:
            "Bots that take orders, keep records, notify an admin, and connect payment without a messy extra tool.",
        },
      ],
    },
    stats: "One place to reach me. You own the source. Myanmar and English.",
    cta: {
      title: "Turn the idea into a system.",
      description:
        "Describe the current workflow on Telegram. We'll decide what to build and how to start.",
      button: "Message @SilverXMM",
    },
    process: {
      kicker: "How it works",
      title: "Four clear steps",
      lead: "From the first conversation to a system you can run.",
      steps: [
        { title: "Discovery", body: "The goal, the users, and the real workflow come first." },
        { title: "Scope & quote", body: "Features, timeline, and cost are agreed before work starts." },
        { title: "Build & test", body: "Built in stages and checked against real use." },
        { title: "Launch", body: "You receive the source, then support stays on." },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Common questions",
      lead: "Common questions before a project starts. Still stuck? Message @SilverXMM.",
      items: [
        { id: "item-1", q: "How long does a project take?", a: "It depends on scope. After discovery you get a stage-by-stage timeline." },
        { id: "item-2", q: "Do I get the source code?", a: "Yes. The source and the notes you need are handed over at completion." },
        { id: "item-3", q: "How is the price set?", a: "Pricing follows features, integrations, and workload, and is agreed first." },
        { id: "item-4", q: "Can you work on a system I already have?", a: "After a review: repair it, add to it, or recommend a rebuild." },
        { id: "item-5", q: "How do I reach you?", a: "Telegram @SilverXMM, TikTok @delsovibe, X @Silverxwkia, or silverxmdev@gmail.com." },
      ],
    },
    button: "Start on Telegram",
    footer: {
      links: [
        { label: "Services", href: "#services" },
        { label: "Process", href: "#process" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
        { label: "Telegram", href: "https://t.me/SilverXMM" },
        { label: "Email", href: "mailto:silverxmdev@gmail.com" },
      ],
      line: "Apps, websites, and Telegram bots.",
    },
  },
  my: {
    langButton: "English",
    nav: [
      { name: "ပင်မ", url: "#home" },
      { name: "ဝန်ဆောင်မှု", url: "#services" },
      { name: "အဆင့်", url: "#process" },
      { name: "ဆက်သွယ်", url: "#contact" },
    ],
    hero: {
      eyebrow: "လုံခြုံရေး နဲ့ တည်ဆောက်မှု",
      title: "Products that work.",
      hidden: "Products that last.",
      description:
        "App၊ website နဲ့ Telegram bot ကို လုပ်ငန်းလမ်းကြောင်းအတိုင်း တည်ဆောက်တယ်။ Source code က မင်းပိုင်။",
      primary: "Telegram",
      secondary: "ဝန်ဆောင်မှု",
      hint: "ခေါင်းစဉ်ပေါ် mouse ရွှေ့ကြည့်ပါ",
    },
    terminal: {
      kicker: "Build session",
      title: "Workflow ကနေ source handover အထိ",
      body: "အော်ဒါ၊ admin နဲ့ payment ကို Telegram bot တစ်ခုထဲမှာ ချိတ်တယ်။ ပြီးရင် source code ကို လွှဲပေးတယ်။",
    },
    chat: {
      label: "Order bot",
      replay: "ပြန်ကြည့်",
      system: "SILVERXM နဲ့ စကားပြော",
      user1: "Telegram bot တစ်ခု လိုချင်တယ်။ အော်ဒါတွေ အလိုအလျောက် စီမံချင်တယ်။",
      reason:
        "ဆိုင်ရဲ့ အော်ဒါလမ်းကြောင်းအတိုင်း စမယ်။ ဘယ်သူလက်ခံလဲ၊ payment ဘယ်လိုအတည်ပြုလဲ၊ admin ဘာမြင်ရမလဲ။ မသုံးမယ့် dashboard မတည်ဆောက်ဘူး။",
      first: [
        "အော်ဒါကို Telegram ထဲကနေ လက်ခံ၊ စာရင်းသွင်း၊ admin ကို အကြောင်းကြားတဲ့ bot အဖြစ် စတည်ဆောက်လို့ရတယ်။",
        "အော်ဒါလက်ခံသူ၊ payment အတည်ပြုပုံ၊ admin မြင်ရမယ့်အရာကို အရင်ချရေးမယ်။ ပြီးရင် source code က မင်းပိုင်။",
      ],
      source: "အဆင့် ၄ ဆင့်",
      user2: "Launch မတိုင်ခင် security ပါ စစ်ပေးနိုင်လား။",
      streamed: [
        "ရတယ်။ Launch မတိုင်ခင် auth၊ admin ဝင်ခွင့်၊ payment စာတွေကို စစ်တယ်။",
        "ပြီးရင် source၊ အကျဉ်း handover၊ ပြင်စရာရှိရင် တိုက်ရိုက်ပြောလို့ရတဲ့ လိုင်းပေးတယ်။",
        "@SilverXMM ကို လက်ရှိ workflow ပြောလိုက်ပါ။",
      ].join("\n\n"),
    },
    services: {
      badge: "SILVERXM",
      heading: "လုပ်ငန်းလမ်းကြောင်းအတိုင်း တည်ဆောက်တယ်",
      description:
        "အသင့်ပုံစံကို အတင်းမထည့်ဘူး။ App၊ website နဲ့ Telegram bot ကို လက်ရှိ workflow နဲ့ကိုက်အောင် ရေးတယ်။",
      talk: "Telegram မှာ ပြောမယ်",
      tabs: [
        {
          label: "Android App",
          badge: "Mobile",
          title: "အရောင်း၊ အော်ဒါ၊ စာရင်းကို ဖုန်းပေါ်မှာ။",
          description:
            "အရောင်း၊ အော်ဒါ၊ စာရင်းနဲ့ customer service ကို ဖုန်းပေါ်မှာ အသုံးပြုလို့ရအောင် ရေးတယ်။",
        },
        {
          label: "Website",
          badge: "Mobile-first",
          title: "မြန်ပြီး brand ကို ယုံကြည်စေမယ့် site။",
          description:
            "စာမျက်နှာမြန်တယ်၊ ကမ်းလှမ်းချက်ရှင်းတယ်၊ မြန်မာပြည်မှာ သုံးတဲ့ ဖုန်းတွေပေါ်မှာလည်း အလုပ်လုပ်တယ်။",
        },
        {
          label: "Telegram Bot",
          badge: "Automation",
          title: "အော်ဒါ၊ admin နဲ့ အကြောင်းကြားချက်။",
          description:
            "အော်ဒါလက်ခံ၊ စာရင်းသိမ်း၊ admin ကို အကြောင်းကြား၊ payment ချိတ်တဲ့ bot။ အပို tool မလိုဘူး။",
        },
      ],
    },
    stats: "တစ်နေရာတည်း ဆက်သွယ်တယ်။ Source code က မင်းပိုင်။ မြန်မာ၊ အင်္ဂလိပ် နှစ်ဘာသာ။",
    cta: {
      title: "စိတ်ကူးကို system တစ်ခုအဖြစ် ပြောင်းမယ်။",
      description:
        "Telegram မှာ လက်ရှိ workflow ကို ရိုးရိုးပြောပြပါ။ ဘာတည်ဆောက်သင့်လဲ၊ ဘယ်လိုစရမလဲ ဆွေးနွေးမယ်။",
      button: "Message @SilverXMM",
    },
    process: {
      kicker: "How it works",
      title: "ရှင်းတဲ့ အဆင့် ၄ ဆင့်",
      lead: "ပထမဆုံး စကားပြောကနေ ကိုယ်တိုင်သုံးလို့ရတဲ့ system အထိ။",
      steps: [
        { title: "Discovery", body: "လိုအပ်ချက်၊ အသုံးပြုသူနဲ့ workflow ကို အရင်ဆွေးနွေးတယ်။" },
        { title: "Scope & quote", body: "Function၊ ကြာချိန်နဲ့ ကုန်ကျစရိတ်ကို မစခင် သတ်မှတ်တယ်။" },
        { title: "Build & test", body: "အဆင့်လိုက် ရေးပြီး လက်တွေ့အသုံးကို စမ်းသပ်တယ်။" },
        { title: "Launch", body: "Source code လွှဲပေးပြီး launch ပြီးနောက် support ဆက်ပေးတယ်။" },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "မေးလေ့ရှိတာတွေ",
      lead: "Project မစခင် မေးလေ့ရှိတဲ့ မေးခွန်းတွေ။ မရှင်းသေးရင် @SilverXMM ကို ပို့ပါ။",
      items: [
        { id: "item-1", q: "Project တစ်ခု ဘယ်လောက်ကြာပါသလဲ?", a: "Function နဲ့ scope ပေါ်မူတည်တယ်။ Discovery ပြီးရင် အဆင့်လိုက် timeline ပေးတယ်။" },
        { id: "item-2", q: "Source code ရပါသလား?", a: "ရတယ်။ Project ပြီးရင် source နဲ့ လိုအပ်တဲ့ မှတ်တမ်းကို လွှဲပေးတယ်။" },
        { id: "item-3", q: "ဈေးနှုန်း ဘယ်လိုသတ်မှတ်ပါသလဲ?", a: "Function၊ ချိတ်ဆက်ရမယ့် service နဲ့ အလုပ်ပမာဏပေါ် အခြေခံတယ်။ စတင်မလုပ်ခင် quote ကို အတည်ပြုတယ်။" },
        { id: "item-4", q: "ရှိပြီးသား system ကို ပြင်ပေးနိုင်ပါသလား?", a: "စစ်ဆေးပြီး ပြင်ခြင်း၊ feature ထည့်ခြင်း၊ သို့မဟုတ် ပြန်တည်ဆောက်ဖို့ အကြံပေးနိုင်တယ်။" },
        { id: "item-5", q: "ဘယ်လို ဆက်သွယ်ရမလဲ?", a: "Telegram @SilverXMM၊ TikTok @delsovibe၊ X @Silverxwkia၊ သို့မဟုတ် silverxmdev@gmail.com။" },
      ],
    },
    button: "Telegram မှာ စမယ်",
    footer: {
      links: [
        { label: "ဝန်ဆောင်မှု", href: "#services" },
        { label: "အဆင့်", href: "#process" },
        { label: "FAQ", href: "#faq" },
        { label: "ဆက်သွယ်", href: "#contact" },
        { label: "Telegram", href: "https://t.me/SilverXMM" },
        { label: "Email", href: "mailto:silverxmdev@gmail.com" },
      ],
      line: "App၊ website နဲ့ Telegram bot။",
    },
  },
} as const;

export const serviceImages = services.images;
