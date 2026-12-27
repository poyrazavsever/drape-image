"use client";
import { useState } from "react";
import { DrapeImage, type VariantProps } from "@/packages/reactive-image/src";
import { Example } from "@/web/shell";

const lake = "/img/c.jpg",
  other = "/img/a.jpg",
  third = "/img/b.jpg";
const variants = {
  "zoom-on-hover": {
    variant: "zoomOnHover",
    zoomScale: 1.6,
    enableTouch: true,
  },
  "hover-switch": {
    variant: "hoverSwitch",
    hoverSrc: other,
    animation: "crossfade",
    enableTouch: true,
  },
  "click-expand": { variant: "clickExpand" },
  "tilt-on-hover": { variant: "tiltOnHover", tiltMax: 18, enableTouch: true },
  "pan-reveal": {
    variant: "panReveal",
    secondarySrc: other,
    animation: "spotlight",
    followCursor: true,
    enableTouch: true,
  },
  "depth-focus": {
    variant: "depthFocus",
    animation: "spotlight",
    focusMode: "cursor",
    enableTouch: true,
  },
  "ken-burns-sequence": {
    variant: "kenBurnsSequence",
    autoplay: true,
    frames: [
      { src: lake, zoom: 1.25, duration: 3500 },
      { src: other, zoom: 1.15, duration: 3500 },
    ],
  },
  "polaroid-stack": {
    variant: "polaroidStack",
    stack: [{ src: lake }, { src: other }, { src: third }],
    aspectRatio: "16 / 9",
    enableTouch: true,
  },
  "scroll-reactive": {
    variant: "scrollReactive",
    animation: "scale",
    opacityFrom: 0.75,
    scaleFrom: 0.65,
    once: false,
  },
  "split-layers": {
    variant: "splitLayers",
    layers: [
      { src: other, depth: 1 },
      { src: lake, depth: 2 },
    ],
    animation: "peel",
    enableTouch: true,
  },
} satisfies Record<string, VariantProps>;
export function ImageExample({
  locale,
  slug,
}: {
  locale: string;
  slug?: string;
}) {
  const tr = locale === "tr";
  const [selected, set] = useState<keyof typeof variants>(
    slug && Object.hasOwn(variants, slug)
      ? (slug as keyof typeof variants)
      : "zoom-on-hover",
  );
  const props = {
    ...variants[selected],
    src: lake,
    alt: tr ? "Dağ gölü" : "Mountain lake",
    style: { width: "100%", aspectRatio: "16 / 9" },
  };
  const code =
    'import { DrapeImage } from "@drapeui/image";\n\n// Replace the /img/ paths with your own images.\n<DrapeImage\n' +
    Object.entries(props)
      .map(
        ([key, value]) =>
          "  " +
          key +
          "=" +
          (typeof value === "string"
            ? JSON.stringify(value)
            : "{" + JSON.stringify(value) + "}"),
      )
      .join("\n") +
    "\n/>";
  const hint =
    selected === "click-expand"
      ? tr
        ? "Tam ekranda görmek için tıkla."
        : "Click the image to open it full screen."
      : selected === "scroll-reactive"
        ? tr
          ? "Efekti görmek için sayfayı kaydır."
          : "Scroll the page to change the scale."
        : selected === "ken-burns-sequence"
          ? tr
            ? "Fotoğraflar arasında otomatik geçişi izle."
            : "Watch the camera move between photos."
          : tr
            ? "İmleci görselin üzerinde gezdir veya dokun."
            : "Move your pointer over the image or tap it.";
  return (
    <Example
      tr={tr}
      code={code}
      hint={hint}
      controls={
        <select
          aria-label={tr ? "Efekt" : "Effect"}
          value={selected}
          onChange={(e) => set(e.target.value as keyof typeof variants)}
        >
          {Object.entries(variants).map(([key, v]) => (
            <option key={key} value={key}>
              {v.variant[0].toUpperCase() + v.variant.slice(1)}
            </option>
          ))}
        </select>
      }
    >
      <div className="image-live" data-effect={selected}>
        <DrapeImage key={selected} {...props} />
      </div>
    </Example>
  );
}
