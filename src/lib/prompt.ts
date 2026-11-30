import type { AnalysisSuccess, ButtonInfo, SectionInfo, ViewportCapture } from "./types";

function px(n: number): string {
  return `${Math.round(n)}px`;
}

function spacingLine(box: { top: number; right: number; bottom: number; left: number }): string {
  return `${box.top}px ${box.right}px ${box.bottom}px ${box.left}px`;
}

function backgroundLine(bg: SectionInfo["background"]): string {
  if (bg.kind === "unavailable") return "Background: Unavailable";
  if (bg.kind === "gradient") {
    return `Background: gradient — ${bg.gradient || bg.image} (base color ${bg.color})`;
  }
  if (bg.kind === "image") {
    return `Background: image — ${bg.image} (base color ${bg.color})`;
  }
  if (bg.kind === "overlay") {
    return `Background: overlay — ${bg.color} over ${bg.image}`;
  }
  return `Background: solid fill ${bg.color}`;
}

function describeSection(section: SectionInfo, index: number, buttons: ButtonInfo[]): string {
  const lines: string[] = [];
  lines.push(`### ${index + 1}. ${section.label} (${section.role})`);
  lines.push(
    `Place this section at approximately y=${px(section.bounds.y)} with width ${px(section.bounds.width)} and height ${px(section.bounds.height)}.`,
  );
  lines.push(
    `Container width: ${
      section.containerWidth === "Unavailable" ? "Unavailable" : px(section.containerWidth)
    }. Alignment: ${section.alignment}.`,
  );
  if (section.columns !== "Unavailable") {
    lines.push(`Use ${section.columns} column(s) with gap ${section.gap}.`);
  }
  lines.push(`Padding: ${spacingLine(section.padding)}. Margin: ${spacingLine(section.margin)}.`);
  lines.push(
    `Typography: ${section.typography.fontFamily} / ${section.typography.fontSize} / weight ${section.typography.fontWeight} / line-height ${section.typography.lineHeight} / color ${section.typography.color}.`,
  );
  lines.push(`Foreground: ${section.foreground}. ${backgroundLine(section.background)}.`);
  lines.push(
    `Border: width ${section.border.width}, style ${section.border.style}, color ${section.border.color}, radius ${section.border.radius}.`,
  );
  lines.push(`Box shadow: ${section.shadow.boxShadow}.`);
  if (section.variants?.length) {
    lines.push(`Repeated component note: ${section.variants.join("; ")}.`);
  }

  const sectionButtons = buttons.filter((b) => b.sectionId === section.id);
  for (const btn of sectionButtons) {
    lines.push(describeButton(btn, section));
  }

  return lines.join("\n");
}

function describeButton(btn: ButtonInfo, section: SectionInfo | null): string {
  const lines: string[] = [];
  const gapHint =
    section && btn.bounds.y >= section.bounds.y
      ? ` Measured position: x=${px(btn.bounds.x)}, y=${px(btn.bounds.y)} within section "${section.label}".`
      : ` Measured position: x=${px(btn.bounds.x)}, y=${px(btn.bounds.y)}.`;

  lines.push(
    `- Button "${btn.label}": size ${px(btn.bounds.width)}×${px(btn.bounds.height)}, padding ${spacingLine(btn.padding)}, fill ${btn.fill}, text ${btn.typography.fontSize}/${btn.typography.fontWeight}/${btn.typography.color}, border ${btn.border.width} ${btn.border.style} ${btn.border.color}, radius ${btn.radius}.${gapHint}`,
  );

  // Concrete relative placement when we can measure against section heading area
  if (section) {
    const gapFromSectionTop = btn.bounds.y - section.bounds.y;
    if (gapFromSectionTop >= 0 && gapFromSectionTop < section.bounds.height) {
      lines.push(
        `  Place this control ${px(gapFromSectionTop)} from the section top edge and ${px(btn.bounds.x - section.bounds.x)} from the section left edge.`,
      );
    }
  }

  if (btn.hover !== "Unavailable") {
    lines.push(
      `  Hover state (measured, not activated): background ${btn.hover.background}, color ${btn.hover.color}, border ${btn.hover.border}, shadow ${btn.hover.boxShadow}, outline ${btn.hover.outline}.`,
    );
  } else {
    lines.push("  Hover state: Unavailable");
  }

  if (btn.focusVisible !== "Unavailable") {
    lines.push(
      `  Keyboard-focus state (measured, not activated): background ${btn.focusVisible.background}, color ${btn.focusVisible.color}, outline ${btn.focusVisible.outline}, shadow ${btn.focusVisible.boxShadow}.`,
    );
  } else {
    lines.push("  Keyboard-focus state: Unavailable");
  }

  return lines.join("\n");
}

function pageRulesBlock(desktop: ViewportCapture): string {
  const r = desktop.pageRules;
  return [
    "## Page-wide design rules",
    `- Viewport analyzed: ${desktop.viewport.width}×${desktop.viewport.height}.`,
    `- Default font: ${r.defaultFontFamily} at ${r.defaultFontSize}, text color ${r.defaultTextColor}.`,
    `- ${backgroundLine(r.bodyBackground)}.`,
    `- Max observed content width: ${
      r.maxContentWidth === "Unavailable" ? "Unavailable" : px(r.maxContentWidth)
    }.`,
    r.primaryActionSelector
      ? `- Primary action candidate: ${r.primaryActionSelector}.`
      : "- Primary action candidate: Unavailable",
  ].join("\n");
}

function mobileChanges(result: AnalysisSuccess): string {
  const lines = ["## Mobile layout changes (390×844 vs 1440×900)"];
  if (!result.responsiveDiffs.length) {
    lines.push(
      "- No significant measured layout deltas between matched sections (or sections could not be paired).",
    );
    return lines.join("\n");
  }

  for (const diff of result.responsiveDiffs) {
    const section =
      result.desktop.sections.find((s) => s.id === diff.sectionId)?.label || diff.sectionId;
    lines.push(`### ${section}`);
    for (const c of diff.changes) lines.push(`- ${c}`);
    if (diff.claimedBreakpoint) {
      lines.push(`- Exact breakpoint from accessible CSS: ${diff.claimedBreakpoint}.`);
    } else {
      lines.push(
        "- Exact breakpoint: not claimed (no accessible CSS media-rule evidence for a specific value).",
      );
    }
  }
  return lines.join("\n");
}

export function buildPrompt(result: Omit<AnalysisSuccess, "prompt"> & { prompt?: string }): string {
  const lines: string[] = [];
  lines.push(`# UI implementation prompt`);
  lines.push(`Source final URL: ${result.finalUrl}`);
  lines.push(`Captured at: ${result.analyzedAt}`);
  lines.push("");
  lines.push(pageRulesBlock(result.desktop));
  lines.push("");
  lines.push("## Implementation instructions (visual order, desktop 1440×900)");

  result.desktop.sections.forEach((section, index) => {
    lines.push("");
    lines.push(describeSection(section, index, result.desktop.buttons));
  });

  const orphanButtons = result.desktop.buttons.filter(
    (b) => !b.sectionId || !result.desktop.sections.some((s) => s.id === b.sectionId),
  );
  if (orphanButtons.length) {
    lines.push("");
    lines.push("## Additional controls");
    for (const btn of orphanButtons) {
      lines.push(describeButton(btn, null));
    }
  }

  lines.push("");
  lines.push(mobileChanges(result as AnalysisSuccess));

  lines.push("");
  lines.push("## Measured interaction states");
  lines.push(
    "Only the following hover/focus values were measured without activating controls. Use Unavailable where measurement failed.",
  );
  for (const btn of result.desktop.buttons.slice(0, 12)) {
    lines.push(
      `- "${btn.label}": hover=${btn.hover === "Unavailable" ? "Unavailable" : btn.hover.background}; focus=${btn.focusVisible === "Unavailable" ? "Unavailable" : btn.focusVisible.outline}`,
    );
  }

  lines.push("");
  lines.push(
    "Implement from the measured values above. Do not invent spacing, colors, or breakpoints that were not observed.",
  );

  return lines.join("\n");
}
