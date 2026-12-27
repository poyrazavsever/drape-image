"use client";
import { CopyAction } from "@/web/shell";
import { Syntax } from "@/web/syntax";
import { useState } from "react";
import Link from "next/link";
import { Silk } from "../silk";
import type { getDictionary } from "@/app/lib/i18n";
import { DrapeImage } from "@/packages/reactive-image/src";
export function HeroSection({
  locale,
  dict,
}: {
  locale: string;
  dict: Awaited<ReturnType<typeof getDictionary>>;
}) {
  const [mode, set] = useState(0);
  const tr = locale === "tr";
  const t = dict.hero;
  const alt = tr
    ? "Dağ gölüne yansıyan ağaçlar"
    : "Pine trees reflected in a mountain lake";
  const [code, setCode] = useState(false);
  const snippet = `import { DrapeImage } from "@drapeui/image";

<DrapeImage
  variant="${["zoomOnHover", "tiltOnHover", "clickExpand"][mode]}"
  src="/img/c.jpg"
  alt="${alt}"
/>`;
  return (
    <section className="family-hero">
      <Silk />
      <div className="family-inner">
        <div>
          <span className="family-pill">Drape Image</span>
          <h1>
            {t.title.line1}
            <br />
            {t.title.line2}
          </h1>
          <p>{t.description}</p>
          <div className="family-links">
            <Link href={`/${locale}/docs/getting-started`}>
              {t.buttons.getStarted} →
            </Link>
            <Link href={"/" + locale + "/docs/gallery"}>
              {t.buttons.viewExamples} ↗
            </Link>
          </div>
        </div>
        <div className="family-panel">
          <div className="family-bar">
            <i />
            <i />
            <i /> image.drapeui.com
            <button
              className="dw-source"
              aria-pressed={code}
              onClick={() => setCode(!code)}
            >
              {code ? (tr ? "Önizleme" : "Preview") : tr ? "Kod" : "Code"}
            </button>
          </div>
          {code ? (
            <div className="dw-hero-code">
              <CopyAction value={snippet} />
              <pre>
                <Syntax code={snippet} />
              </pre>
            </div>
          ) : (
            <>
              <div className="image-tabs">
                {(tr
                  ? ["Yakınlaştır", "Eğ", "Genişlet"]
                  : ["Zoom", "Tilt", "Expand"]
                ).map((name, i) => (
                  <button
                    key={name}
                    onClick={() => set(i)}
                    aria-pressed={mode === i}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <div className="image-stage">
                <DrapeImage
                  key={mode}
                  variant={
                    (["zoomOnHover", "tiltOnHover", "clickExpand"] as const)[
                      mode
                    ]
                  }
                  alt={alt}
                  src="/img/c.jpg"
                  imgClassName="image-sample"
                />
              </div>
              <small>
                {mode === 2
                  ? tr
                    ? "Görsele tıkla"
                    : "Click the photo to expand"
                  : tr
                    ? "Görselin üzerinde gezin"
                    : "Move your pointer over the photo"}
              </small>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
