<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/poyrazavsever/drape-image/drape-branding/packages/reactive-image/brand/logo-dark.svg">
    <img src="https://raw.githubusercontent.com/poyrazavsever/drape-image/drape-branding/packages/reactive-image/brand/logo.svg" width="414" alt="Drape Image">
  </picture>
</p>

# Drape Image

Interactive React images with ten variants for hover, zoom, tilt, lightboxes, scroll effects and layered motion.

[Documentation](https://image.drapeui.com) · [Source](https://github.com/poyrazavsever/drape-image/tree/drape-branding) · [Report an issue](https://github.com/poyrazavsever/drape-image/issues)

> The Drape package name is pending publication. The install command below targets the upcoming release. To try it today, build this branch locally.

## Installation

Install alongside React and React DOM 18 or later.

```sh
npm install drape-image
```

## Quick start

Give the image a meaningful alt description. This example magnifies the area under the pointer.

```tsx
"use client";

import { DrapeImage } from "drape-image";

export function ProductDetail() {
  return (
    <DrapeImage
      src="/images/linen.jpg"
      alt="Close-up of the green linen weave"
      variant="zoomOnHover"
      origin="cursor"
      zoomScale={1.6}
    />
  );
}
```

## Choose a variant

| `variant` | Interaction |
| --- | --- |
| `hoverSwitch` | Swap between two views using `hoverSrc`. |
| `zoomOnHover` | Magnify a product detail around the cursor or a fixed point. |
| `tiltOnHover` | Tilt a card as the pointer moves. |
| `clickExpand` | Open a larger image in a modal. |
| `panReveal` | Reveal an image with a moving mask. |
| `kenBurnsSequence` | Pan and zoom through a sequence. |
| `polaroidStack` | Present several photos as a stack. |
| `scrollReactive` | Tie transforms to scroll progress. |
| `depthFocus` | Move a focus region over the image. |
| `splitLayers` | Give foreground and background layers different motion. |

## Show a second view

```tsx
"use client";

import { DrapeImage, type DrapeImageProps } from "drape-image";

const jacket = {
  variant: "hoverSwitch",
  src: "/images/jacket-front.jpg",
  hoverSrc: "/images/jacket-back.jpg",
  alt: "Reversible jacket in sage green",
  animation: "crossfade",
  preloadHover: true,
  enableTouch: true,
} satisfies DrapeImageProps;

export function JacketPreview() {
  return <DrapeImage {...jacket} />;
}
```

## Styling and loading

Use `className` for the container and `imgClassName` for the image. Reserve space with a fixed aspect ratio to keep the surrounding layout stable. Set `loading="eager"` for a prominent first image and use `loading="lazy"` for images farther down the page.

## Moving from Reactive Image

Change the package path to `drape-image`. The new names are `DrapeImage` and `DrapeImageProps`. The original `ReactiveImage` and `ReactiveImageProps` exports remain available for existing code.

## Build locally

```sh
git clone --branch drape-branding https://github.com/poyrazavsever/drape-image.git
cd drape-image
npm ci
npm run build:package
npm run tsc:check -w drape-image
npm pack --ignore-scripts --workspace drape-image
```

Install the generated `.tgz` in a test project with `npm install /path/to/package.tgz`.

## Drape packages

[Drape UI](https://github.com/poyrazavsever/drape-ui/tree/drape-branding) · [Drape Switcher](https://github.com/poyrazavsever/drape-switcher/tree/drape-branding) · [Drape Image](https://github.com/poyrazavsever/drape-image/tree/drape-branding)

## License

MIT © Poyraz Avsever
