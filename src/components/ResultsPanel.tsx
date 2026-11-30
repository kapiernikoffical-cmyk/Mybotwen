"use client";

import { useMemo, useState } from "react";
import type { AnalysisSuccess, SectionInfo } from "@/lib/types";

type Tab = "breakdown" | "prompt" | "host";

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Yangon",
      dateStyle: "medium",
      timeStyle: "medium",
      hour12: false,
    }).format(new Date(iso)) + " (Asia/Rangoon)";
  } catch {
    return iso;
  }
}

function Preview({
  capture,
  selected,
}: {
  capture: AnalysisSuccess["desktop"];
  selected: SectionInfo | null;
}) {
  const scale = 360 / capture.viewport.width;
  const height = Math.min(520, capture.pageHeight * scale);

  return (
    <div className="preview-frame" style={{ height }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${capture.screenshotBase64}`}
        alt={`${capture.viewport.label} page preview`}
        className="preview-frame__img"
        style={{
          width: capture.viewport.width * scale,
          height: capture.pageHeight * scale,
        }}
      />
      {selected && (
        <div
          className="preview-frame__hl"
          style={{
            left: selected.bounds.x * scale,
            top: selected.bounds.y * scale,
            width: selected.bounds.width * scale,
            height: selected.bounds.height * scale,
          }}
        />
      )}
    </div>
  );
}

function SectionDetail({ section, title }: { section: SectionInfo; title: string }) {
  return (
    <div className="measure-card">
      <h4>{title}</h4>
      <dl>
        <div>
          <dt>Role</dt>
          <dd>{section.role}</dd>
        </div>
        <div>
          <dt>Bounds</dt>
          <dd>
            {Math.round(section.bounds.width)}×{Math.round(section.bounds.height)} at (
            {Math.round(section.bounds.x)}, {Math.round(section.bounds.y)})
          </dd>
        </div>
        <div>
          <dt>Container</dt>
          <dd>
            {section.containerWidth === "Unavailable"
              ? "Unavailable"
              : `${section.containerWidth}px`}{" "}
            · {section.alignment}
          </dd>
        </div>
        <div>
          <dt>Columns / gap</dt>
          <dd>
            {section.columns} / {section.gap}
          </dd>
        </div>
        <div>
          <dt>Padding</dt>
          <dd>
            {section.padding.top}/{section.padding.right}/{section.padding.bottom}/
            {section.padding.left}px
          </dd>
        </div>
        <div>
          <dt>Typography</dt>
          <dd>
            {section.typography.fontSize} · {section.typography.fontWeight} ·{" "}
            {section.typography.color}
          </dd>
        </div>
        <div>
          <dt>Colors</dt>
          <dd>
            fg {section.foreground} · bg {section.background.kind} {section.background.color}
          </dd>
        </div>
        <div>
          <dt>Border / radius</dt>
          <dd>
            {section.border.width} · {section.border.radius}
          </dd>
        </div>
        <div>
          <dt>Shadow</dt>
          <dd>{section.shadow.boxShadow}</dd>
        </div>
      </dl>
    </div>
  );
}

export function ResultsPanel({ result }: { result: AnalysisSuccess }) {
  const [tab, setTab] = useState<Tab>("breakdown");
  const [selectedId, setSelectedId] = useState<string>(result.desktop.sections[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const selectedDesktop = useMemo(
    () => result.desktop.sections.find((s) => s.id === selectedId) ?? null,
    [result, selectedId],
  );

  const selectedMobile = useMemo(() => {
    if (!selectedDesktop) return null;
    return (
      result.mobile.sections.find(
        (s) => s.role === selectedDesktop.role && s.label === selectedDesktop.label,
      ) ||
      result.mobile.sections.find((s) => s.role === selectedDesktop.role) ||
      null
    );
  }, [result, selectedDesktop]);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(result.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="results" id="results">
      <div className="results__meta">
        <p>
          Final URL: <code>{result.finalUrl}</code>
        </p>
        <p>Capture: {formatTime(result.analyzedAt)}</p>
      </div>

      <div className="tabs" role="tablist" aria-label="Analysis views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "breakdown"}
          className={tab === "breakdown" ? "tab tab--active" : "tab"}
          onClick={() => setTab("breakdown")}
        >
          UI breakdown
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "prompt"}
          className={tab === "prompt" ? "tab tab--active" : "tab"}
          onClick={() => setTab("prompt")}
        >
          Generated prompt
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "host"}
          className={tab === "host" ? "tab tab--active" : "tab"}
          onClick={() => setTab("host")}
        >
          Host &amp; IP
        </button>
      </div>

      {tab === "breakdown" && (
        <div className="breakdown">
          <div className="section-list">
            <h3>Sections</h3>
            <ul>
              {result.desktop.sections.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={
                      selectedId === s.id ? "section-item section-item--active" : "section-item"
                    }
                    onClick={() => setSelectedId(s.id)}
                  >
                    <span className="section-item__role">{s.role}</span>
                    <span className="section-item__label">{s.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="breakdown__previews">
            <div>
              <p className="preview-label">Desktop {result.desktop.viewport.label}</p>
              <Preview capture={result.desktop} selected={selectedDesktop} />
            </div>
            <div>
              <p className="preview-label">Mobile {result.mobile.viewport.label}</p>
              <Preview
                capture={result.mobile}
                selected={
                  selectedMobile
                    ? selectedMobile
                    : null
                }
              />
            </div>
          </div>

          <div className="breakdown__measures">
            {selectedDesktop ? (
              <SectionDetail section={selectedDesktop} title="Desktop measurements" />
            ) : (
              <p>Section ရွေးပါ။</p>
            )}
            {selectedMobile ? (
              <SectionDetail section={selectedMobile} title="Mobile measurements" />
            ) : (
              <div className="measure-card">
                <h4>Mobile measurements</h4>
                <p>Unavailable — matching section not found.</p>
              </div>
            )}
          </div>

          {selectedDesktop && (
            <div className="button-table">
              <h3>Buttons in section</h3>
              <table>
                <thead>
                  <tr>
                    <th>Label</th>
                    <th>Size</th>
                    <th>Fill</th>
                    <th>Radius</th>
                    <th>Hover</th>
                    <th>Focus</th>
                  </tr>
                </thead>
                <tbody>
                  {result.desktop.buttons
                    .filter((b) => b.sectionId === selectedDesktop.id)
                    .map((b) => (
                      <tr key={b.id}>
                        <td>{b.label}</td>
                        <td>
                          {b.bounds.width}×{b.bounds.height}
                        </td>
                        <td>
                          <code>{b.fill}</code>
                        </td>
                        <td>{b.radius}</td>
                        <td>
                          {b.hover === "Unavailable" ? "Unavailable" : b.hover.background}
                        </td>
                        <td>
                          {b.focusVisible === "Unavailable"
                            ? "Unavailable"
                            : b.focusVisible.outline}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === "prompt" && (
        <div className="prompt-view">
          <div className="prompt-view__actions">
            <button type="button" className="btn btn--primary" onClick={copyPrompt}>
              Copy prompt
            </button>
            {copied && <span className="copied-flag">Copied</span>}
          </div>
          <pre className="prompt-view__code">
            <code>{result.prompt}</code>
          </pre>
        </div>
      )}

      {tab === "host" && (
        <div className="host-view">
          <p className="host-view__badge">{result.host.label}</p>
          {result.host.redirected && (
            <p className="host-view__redirect">
              Redirected: <code>{result.host.requestedHostname}</code> →{" "}
              <code>{result.host.finalHostname}</code>
            </p>
          )}
          <div className="host-grid">
            <HostCard title="Requested hostname" record={result.host.requested} />
            <HostCard title="Final hostname" record={result.host.final} />
          </div>
        </div>
      )}
    </section>
  );
}

function HostCard({
  title,
  record,
}: {
  title: string;
  record: AnalysisSuccess["host"]["final"];
}) {
  return (
    <div className="host-card">
      <h3>{title}</h3>
      <dl>
        <div>
          <dt>Hostname</dt>
          <dd>
            <code>{record.hostname}</code>
          </dd>
        </div>
        <div>
          <dt>IPv4 (A)</dt>
          <dd>
            {record.ipv4.length ? record.ipv4.map((ip) => <code key={ip}>{ip}</code>) : "Unavailable"}
          </dd>
        </div>
        <div>
          <dt>IPv6 (AAAA)</dt>
          <dd>
            {record.ipv6.length ? record.ipv6.map((ip) => <code key={ip}>{ip}</code>) : "Unavailable"}
          </dd>
        </div>
        <div>
          <dt>Lookup time</dt>
          <dd>{formatTime(record.lookupAt)}</dd>
        </div>
        <div>
          <dt>Hosting</dt>
          <dd>
            {record.hostingHint
              ? record.hostingHint
              : "Not named — no reliable evidence (CDN edge IPs are not treated as origin proof)."}
          </dd>
        </div>
      </dl>
      <ul className="host-notes">
        {record.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}
