/**
 * Browser-side extraction logic. Serialized into page.evaluate().
 * Must remain self-contained (no imports).
 */
export function getExtractFunction() {
  return () => {
    const UNAVAILABLE = "Unavailable";

    const visible = (el: Element): boolean => {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
        return false;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return false;
      return true;
    };

    const spacing = (style: CSSStyleDeclaration, prefix: "padding" | "margin") => ({
      top: parseFloat(style.getPropertyValue(`${prefix}-top`)) || 0,
      right: parseFloat(style.getPropertyValue(`${prefix}-right`)) || 0,
      bottom: parseFloat(style.getPropertyValue(`${prefix}-bottom`)) || 0,
      left: parseFloat(style.getPropertyValue(`${prefix}-left`)) || 0,
    });

    const typography = (style: CSSStyleDeclaration) => ({
      fontFamily: style.fontFamily || UNAVAILABLE,
      fontSize: style.fontSize || UNAVAILABLE,
      fontWeight: style.fontWeight || UNAVAILABLE,
      lineHeight: style.lineHeight || UNAVAILABLE,
      letterSpacing: style.letterSpacing || UNAVAILABLE,
      color: style.color || UNAVAILABLE,
      textAlign: style.textAlign || UNAVAILABLE,
      textTransform: style.textTransform || UNAVAILABLE,
    });

    const borderInfo = (style: CSSStyleDeclaration) => ({
      width: `${style.borderTopWidth} ${style.borderRightWidth} ${style.borderBottomWidth} ${style.borderLeftWidth}`,
      style: `${style.borderTopStyle} ${style.borderRightStyle} ${style.borderBottomStyle} ${style.borderLeftStyle}`,
      color: `${style.borderTopColor} ${style.borderRightColor} ${style.borderBottomColor} ${style.borderLeftColor}`,
      radius: style.borderRadius || "0px",
    });

    const parseBackground = (style: CSSStyleDeclaration) => {
      const color = style.backgroundColor || UNAVAILABLE;
      const image = style.backgroundImage || "none";
      const notes: string[] = [];
      let kind: "solid" | "gradient" | "image" | "overlay" | "unavailable" = "solid";
      let gradient: string | null = null;

      if (!color || color === UNAVAILABLE) kind = "unavailable";

      if (image && image !== "none") {
        if (/gradient\(/i.test(image)) {
          kind = "gradient";
          gradient = image;
          notes.push("Observed CSS gradient via background-image.");
        } else if (/url\(/i.test(image)) {
          kind = "image";
          notes.push("Observed background-image URL.");
        }
        // translucent color over image ≈ overlay
        if (/rgba?\([^)]+,\s*(0?\.\d+|0)\)/i.test(color) && /url\(/i.test(image)) {
          kind = "overlay";
          notes.push("Semi-transparent fill over image suggests overlay.");
        }
      }

      return { kind, color, image, gradient, notes };
    };

    const roleOf = (el: Element): string => {
      const tag = el.tagName.toLowerCase();
      const role = el.getAttribute("role")?.toLowerCase() || "";
      const idClass = `${el.id} ${el.className}`.toLowerCase();

      if (tag === "nav" || role === "navigation" || /nav|header-menu|navbar/.test(idClass)) {
        return "navigation";
      }
      if (tag === "footer" || role === "contentinfo" || /\bfooter\b/.test(idClass)) {
        return "footer";
      }
      if (tag === "form" || role === "form" || /\bform\b/.test(idClass)) {
        return "form";
      }
      if (/hero|banner|jumbotron|masthead/.test(idClass) || role === "banner") {
        return "hero";
      }
      if (/cta|call-to-action|signup|subscribe/.test(idClass)) {
        return "cta";
      }
      const kids = Array.from(el.children).filter(visible);
      if (kids.length >= 3) {
        const widths = kids.map((c) => c.getBoundingClientRect().width);
        const avg = widths.reduce((a, b) => a + b, 0) / widths.length;
        const similar = widths.filter((w) => Math.abs(w - avg) < avg * 0.35).length;
        if (similar >= 3) return "content-grid";
      }
      return "content";
    };

    const labelOf = (el: Element, role: string, index: number): string => {
      const heading = el.querySelector("h1,h2,h3,h4");
      if (heading?.textContent?.trim()) {
        const t = heading.textContent.trim().replace(/\s+/g, " ");
        return t.slice(0, 80);
      }
      const aria = el.getAttribute("aria-label");
      if (aria) return aria.slice(0, 80);
      const map: Record<string, string> = {
        navigation: "Navigation",
        hero: "Hero",
        form: "Form",
        footer: "Footer",
        cta: "Call to action",
        "content-grid": "Content grid",
        content: "Content section",
      };
      return `${map[role] || "Section"} ${index + 1}`;
    };

    const alignmentOf = (style: CSSStyleDeclaration, el: Element): string => {
      const parts: string[] = [];
      if (style.display.includes("flex")) {
        parts.push(`flex (${style.justifyContent} / ${style.alignItems})`);
      } else if (style.display.includes("grid")) {
        parts.push(`grid (${style.gridTemplateColumns || "auto"})`);
      } else {
        parts.push(style.display || "block");
      }
      if (style.marginLeft === "auto" && style.marginRight === "auto") {
        parts.push("centered via margin auto");
      }
      const maxW = style.maxWidth;
      if (maxW && maxW !== "none") parts.push(`max-width ${maxW}`);
      const textAlign = style.textAlign;
      if (textAlign && textAlign !== "start" && textAlign !== "left") {
        parts.push(`text-align ${textAlign}`);
      }
      // Infer content alignment from first meaningful child
      const child = Array.from(el.children).find(visible);
      if (child) {
        const cr = child.getBoundingClientRect();
        const pr = el.getBoundingClientRect();
        if (cr.width > 0 && pr.width > 0) {
          const leftGap = cr.left - pr.left;
          const rightGap = pr.right - cr.right;
          if (Math.abs(leftGap - rightGap) < 8 && leftGap > 16) {
            parts.push("child visually centered");
          } else if (leftGap < 8) {
            parts.push("child start-aligned");
          }
        }
      }
      return parts.join("; ") || UNAVAILABLE;
    };

    const columnsOf = (el: Element, style: CSSStyleDeclaration): number | "Unavailable" => {
      if (style.display.includes("grid") && style.gridTemplateColumns) {
        const cols = style.gridTemplateColumns.split(" ").filter(Boolean);
        if (cols.length) return cols.length;
      }
      const kids = Array.from(el.children).filter(visible);
      if (kids.length < 2) return 1;
      const tops = kids.map((c) => Math.round(c.getBoundingClientRect().top));
      const firstRowTop = tops[0];
      const firstRow = kids.filter((_, i) => Math.abs(tops[i] - firstRowTop) < 12);
      return firstRow.length || "Unavailable";
    };

    const landmarkSelector =
      "header, nav, main, footer, section, article, form, [role='banner'], [role='navigation'], [role='main'], [role='contentinfo'], [role='region']";
    const wrapperSelector =
      "body > div, main > div, #__next > div, #root > div, body > main, body > header, body > footer, body > section, body > article";

    let candidateEls = Array.from(
      document.querySelectorAll(`${landmarkSelector}, ${wrapperSelector}`),
    ).filter((el) => {
      if (!visible(el)) return false;
      const rect = el.getBoundingClientRect();
      if (rect.height < 32 || rect.width < 60) return false;
      const tag = el.tagName.toLowerCase();
      if (tag === "script" || tag === "style" || tag === "link" || tag === "meta") return false;
      return true;
    });

    // Fallback for sparse pages (e.g. example.com): group body block children into synthetic sections
    if (candidateEls.length === 0) {
      const blocks = Array.from(document.body.children).filter((el) => {
        const tag = el.tagName.toLowerCase();
        if (["script", "style", "link", "meta", "noscript"].includes(tag)) return false;
        return visible(el);
      });

      // Prefer a single content cluster if the page is a short document
      if (blocks.length > 0) {
        candidateEls = [document.body];
      }
    }

    // Deduplicate nested duplicates: keep outer-most meaningful blocks, but allow nested hero inside main
    const sections: Array<{
      el: Element;
      role: string;
      bounds: { x: number; y: number; width: number; height: number };
    }> = [];

    for (const el of candidateEls) {
      let role = roleOf(el);
      if (el === document.body) role = "content";

      const rect = el.getBoundingClientRect();
      const bounds = {
        x: Math.round(rect.x + window.scrollX),
        y: Math.round(rect.y + window.scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };

      // Skip body-level wrappers that essentially cover the whole page if we have better sections
      const almostFullPage =
        bounds.width >= window.innerWidth * 0.95 &&
        bounds.height >= document.documentElement.scrollHeight * 0.85;

      if (almostFullPage && el.tagName.toLowerCase() === "div" && candidateEls.length > 1) {
        continue;
      }

      const nestedInExisting = sections.some((s) => s.el.contains(el) && s.el !== el);
      const containsExisting = sections.some((s) => el.contains(s.el) && s.el !== el);

      if (nestedInExisting) {
        const parent = sections.find((s) => s.el.contains(el));
        if (parent && parent.role === role) continue;
        if (parent && !["hero", "form", "content-grid", "cta", "navigation", "footer"].includes(role)) {
          continue;
        }
      }

      if (containsExisting && role === "content") {
        continue;
      }

      sections.push({ el, role, bounds });
    }

    // If still empty, force body as the sole section
    if (sections.length === 0 && document.body) {
      const rect = document.body.getBoundingClientRect();
      sections.push({
        el: document.body,
        role: "content",
        bounds: {
          x: Math.round(rect.x + window.scrollX),
          y: Math.round(rect.y + window.scrollY),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        },
      });
    }

    // Sort by document order (top then left)
    sections.sort((a, b) => a.bounds.y - b.bounds.y || a.bounds.x - b.bounds.x);

    // Group repeated components
    const signature = (el: Element, role: string) => {
      const childTags = Array.from(el.children)
        .slice(0, 6)
        .map((c) => c.tagName)
        .join(">");
      return `${role}|${el.tagName}|${childTags}`;
    };
    const groups = new Map<string, number>();
    for (const s of sections) {
      const key = signature(s.el, s.role);
      groups.set(key, (groups.get(key) || 0) + 1);
    }

    const sectionResults = sections.map((s, index) => {
      const style = window.getComputedStyle(s.el);
      const key = signature(s.el, s.role);
      const count = groups.get(key) || 1;
      const id = `section-${index + 1}`;
      const maxWidth = style.maxWidth;
      let containerWidth: number | "Unavailable" = Math.round(s.bounds.width);
      if (maxWidth && maxWidth !== "none") {
        const parsed = parseFloat(maxWidth);
        if (!Number.isNaN(parsed)) containerWidth = parsed;
      }

      return {
        id,
        role: s.role,
        label: labelOf(s.el, s.role, index),
        selectorHint: `${s.el.tagName.toLowerCase()}${s.el.id ? `#${s.el.id}` : ""}${
          typeof s.el.className === "string" && s.el.className.trim()
            ? "." + s.el.className.trim().split(/\s+/).slice(0, 2).join(".")
            : ""
        }`,
        bounds: s.bounds,
        containerWidth,
        alignment: alignmentOf(style, s.el),
        columns: columnsOf(s.el, style),
        gap: style.gap || style.rowGap || "0px",
        padding: spacing(style, "padding"),
        margin: spacing(style, "margin"),
        typography: typography(style),
        foreground: style.color || UNAVAILABLE,
        background: parseBackground(style),
        border: borderInfo(style),
        shadow: { boxShadow: style.boxShadow || "none" },
        childrenSummary: `${Array.from(s.el.children).filter(visible).length} visible children`,
        groupKey: count > 1 ? key : undefined,
        variants: count > 1 ? [`Repeated pattern ×${count}`] : undefined,
        __el: s.el,
      };
    });

    const buttonSelector =
      'button, a[role="button"], input[type="submit"], input[type="button"], [class*="btn" i], [class*="button" i]';

    let buttonEls = Array.from(document.querySelectorAll(buttonSelector)).filter((el) => {
      if (!visible(el)) return false;
      const rect = el.getBoundingClientRect();
      return rect.width >= 20 && rect.height >= 16;
    });

    // Also include prominent standalone links that act as CTAs (styled or sole actions)
    if (buttonEls.length === 0) {
      buttonEls = Array.from(document.querySelectorAll("a[href]"))
        .filter((el) => {
          if (!visible(el)) return false;
          const rect = el.getBoundingClientRect();
          if (rect.width < 40 || rect.height < 14) return false;
          const text = (el.textContent || "").trim();
          return text.length > 0 && text.length < 60;
        })
        .slice(0, 12);
    }

    // Dedup nested
    const filteredButtons = buttonEls.filter((el, i, arr) => {
      return !arr.some((other, j) => j !== i && other.contains(el) && other !== el);
    });

    const buttonResults = filteredButtons.slice(0, 40).map((el, index) => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const label =
        (el.getAttribute("aria-label") ||
          (el as HTMLInputElement).value ||
          el.textContent ||
          UNAVAILABLE)
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 80) || UNAVAILABLE;

      const owner = sectionResults.find((s) => (s as { __el: Element }).__el.contains(el));

      return {
        id: `button-${index + 1}`,
        label,
        sectionId: owner?.id ?? null,
        tagName: el.tagName.toLowerCase(),
        bounds: {
          x: Math.round(rect.x + window.scrollX),
          y: Math.round(rect.y + window.scrollY),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        },
        padding: spacing(style, "padding"),
        fill: style.backgroundColor || UNAVAILABLE,
        typography: typography(style),
        border: borderInfo(style),
        radius: style.borderRadius || "0px",
        // hover/focus filled later from Node via forced states
        hover: UNAVAILABLE as string,
        focusVisible: UNAVAILABLE as string,
        __el: el,
      };
    });

    const bodyStyle = window.getComputedStyle(document.body);
    const rootStyle = window.getComputedStyle(document.documentElement);

    // Prefer opaque page background: if body is transparent, use html background.
    const bodyBg = parseBackground(bodyStyle);
    const rootBg = parseBackground(rootStyle);
    const pageBackground =
      /rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)|transparent/i.test(bodyBg.color) &&
      rootBg.color &&
      !/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)|transparent/i.test(rootBg.color)
        ? { ...rootBg, notes: [...rootBg.notes, "Taken from html element because body background was transparent."] }
        : bodyBg.color === "rgba(0, 0, 0, 0)" || bodyBg.color === "transparent"
          ? {
              kind: "solid" as const,
              color: "rgb(255, 255, 255)",
              image: "none",
              gradient: null,
              notes: ["Body/html background transparent; browsers paint default white canvas."],
            }
          : bodyBg;

    // max content width heuristic
    let maxContentWidth: number | "Unavailable" = UNAVAILABLE as unknown as number;
    const centers = sectionResults
      .map((s) => s.containerWidth)
      .filter((w): w is number => typeof w === "number" && w < window.innerWidth * 0.98);
    if (centers.length) {
      maxContentWidth = Math.max(...centers);
    }

    const primary =
      buttonResults.find((b) => /sign|get started|analyze|subscribe|buy|start|cta/i.test(b.label)) ||
      buttonResults[0] ||
      null;

    // Strip __el before return — Playwright structured clone can't send DOM nodes.
    // We keep indexes for hover probing on the Node side via selectors instead.
    return {
      pageWidth: document.documentElement.scrollWidth,
      pageHeight: document.documentElement.scrollHeight,
      sections: sectionResults.map((s) => {
        const { __el, ...rest } = s;
        void __el;
        return rest;
      }),
      buttons: buttonResults.map((b) => {
        const { __el, ...rest } = b;
        void __el;
        return rest;
      }),
      buttonPaths: buttonResults.map((b) => {
        const el = (b as unknown as { __el: Element }).__el;
        // Build a simple unique path
        const parts: string[] = [];
        let cur: Element | null = el;
        while (cur && cur !== document.documentElement) {
          const parent: Element | null = cur.parentElement;
          if (!parent) break;
          const siblings = Array.from(parent.children).filter((c) => c.tagName === cur!.tagName);
          const idx = siblings.indexOf(cur) + 1;
          parts.unshift(`${cur.tagName.toLowerCase()}:nth-of-type(${idx})`);
          cur = parent;
        }
        return parts.join(" > ");
      }),
      pageRules: {
        bodyBackground: pageBackground,
        defaultFontFamily: bodyStyle.fontFamily || rootStyle.fontFamily || UNAVAILABLE,
        defaultFontSize: bodyStyle.fontSize || rootStyle.fontSize || UNAVAILABLE,
        defaultTextColor: bodyStyle.color || UNAVAILABLE,
        maxContentWidth,
        primaryActionSelector: primary ? `button:${primary.label}` : null,
      },
      loginWallHeuristic: (() => {
        const text = (document.body.innerText || "").slice(0, 4000).toLowerCase();
        const hasPassword = !!document.querySelector('input[type="password"]');
        const loginWords = /(sign in|log in|login|authenticate|verify you are human|captcha|access denied)/i.test(
          text,
        );
        const fewSections = sectionResults.length <= 2;
        return hasPassword && loginWords && fewSections;
      })(),
    };
  };
}

export type ExtractResult = ReturnType<ReturnType<typeof getExtractFunction>>;
