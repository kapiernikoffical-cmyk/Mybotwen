"use client";

import { FormEvent, useState } from "react";
import { PenguinMark } from "./PenguinMark";
import { SamplePrompt } from "./SamplePrompt";
import { ResultsPanel } from "./ResultsPanel";
import type { AnalysisResult, AnalysisSuccess } from "@/lib/types";

export function AnalyzerApp() {
  const [url, setUrl] = useState("https://example.com");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisSuccess | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const raw = await res.text();
      let data: AnalysisResult | null = null;
      if (raw.trim()) {
        try {
          data = JSON.parse(raw) as AnalysisResult;
        } catch {
          setError(
            `Server က JSON မပြန်ပါ (HTTP ${res.status})။ Vercel function crash/timeout ဖြစ်နိုင်သည်။`,
          );
          return;
        }
      } else {
        setError(
          `Server က အလွတ် response ပြန်သည် (HTTP ${res.status})။ Analyze API crash ဖြစ်နေသည် — Vercel တွင် Chromium deploy ပြန်တင်ရန် လိုနိုင်သည်။`,
        );
        return;
      }
      if (!data.ok) {
        setError(`${data.error.message}${data.error.details ? ` — ${data.error.details}` : ""}`);
        return;
      }
      setResult(data);
      requestAnimationFrame(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <PenguinMark size={44} className="brand__mark" />
          <span className="brand__name">Sxlabaura</span>
        </div>
        <p className="site-header__tag">URL → measured UI prompt</p>
      </header>

      <main>
        <section className="hero">
          <div className="hero__copy">
            <h1 className="hero__title">Website တစ်ခုရဲ့ UI ကို Prompt အဖြစ် ပြောင်းပါ</h1>
            <p className="hero__sub">
              Public webpage တစ်ခုကို 1440×900 နှင့် 390×844 မှာ render ပြီး DOM, CSS,
              section map တို့မှ တိကျသော English implementation prompt ထုတ်ပေးသည်။
            </p>

            <form className="url-form" onSubmit={onSubmit}>
              <label className="url-form__label" htmlFor="url">
                URL
              </label>
              <div className="url-form__row">
                <input
                  id="url"
                  name="url"
                  type="url"
                  inputMode="url"
                  required
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="url-form__input"
                  autoComplete="url"
                />
                <button type="submit" className="btn btn--primary" disabled={loading}>
                  {loading ? "Analyzing…" : "Analyze website"}
                </button>
              </div>
              <p className="url-form__hint">Public HTTP / HTTPS သာ။ Private / localhost ပိတ်ထားသည်။</p>
            </form>

            {error && (
              <div className="error-box" role="alert">
                <strong>Analysis မအောင်မြင်ပါ</strong>
                <p>{error}</p>
                <p className="error-box__note">Sample results ဖြင့် အစားထိုးမည် မဟုတ်ပါ။</p>
              </div>
            )}
          </div>

          <div className="hero__sample">
            <SamplePrompt />
          </div>
        </section>

        {loading && (
          <div className="loading-banner" aria-live="polite">
            Playwright Chromium ဖြင့် renderနေသည် — fonts နှင့် layout settle အထိ စောင့်နေသည်…
          </div>
        )}

        {result && <ResultsPanel result={result} />}
      </main>

      <footer className="site-footer">
        <PenguinMark size={28} />
        <span>Sxlabaura — measured UI prompts for builders</span>
      </footer>
    </div>
  );
}
