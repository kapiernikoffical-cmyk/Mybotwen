const SAMPLE = `# UI implementation prompt
Source: example.com (sample)

## Page-wide design rules
- Viewport: 1440×900
- Default font: system-ui at 16px, text color #111
- Background: solid fill #ffffff
- Max content width: 1120px

## Implementation instructions
### 1. Navigation
Place a horizontal nav, height 64px, padding 0 32px.
Logo left, links right with 24px gap.

### 2. Hero
Headline 48px/700. Primary button below heading with 16px gap.
Button: 48×160, fill #00C853, radius 0, border 2px solid #0a0a0a.

## Mobile (390×844)
- Nav collapses; hero type 32px.
- Exact breakpoint: not claimed.`;

export function SamplePrompt() {
  return (
    <aside className="sample-panel" aria-label="Sample prompt">
      <div className="sample-panel__bar">
        <span className="sample-panel__label">Sample prompt</span>
        <span className="sample-panel__meta">preview · English</span>
      </div>
      <pre className="sample-panel__code">
        <code>{SAMPLE}</code>
      </pre>
    </aside>
  );
}
