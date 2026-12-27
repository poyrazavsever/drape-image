import { ImageExample } from "@/app/components/ImageExample";
import Overview from "@/web/overview";
export default async function Docs({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tr = locale === "tr";
  const entries = [
    [
      "Installation",
      "Kurulum",
      "Add the component to your React app.",
      "React uygulamana bileşeni ekle.",
      "getting-started",
    ],
    [
      "Hover switch",
      "Görsel değişimi",
      "Swap images as the pointer moves over them.",
      "Üzerine gelince ikinci görsele geç.",
      "hover-switch",
    ],
    [
      "Playground",
      "Deneme alanı",
      "Try effects and copy the code.",
      "Efektleri dene ve kodu kopyala.",
      "examples",
    ],
    [
      "Zoom on hover",
      "Yakınlaştırma",
      "Reveal details under the pointer.",
      "İmlecin altındaki detayları göster.",
      "zoom-on-hover",
    ],
    [
      "Tilt on hover",
      "Eğim",
      "Add depth with a subtle tilt.",
      "Hafif bir eğimle derinlik kat.",
      "tilt-on-hover",
    ],
    [
      "Click to expand",
      "Büyütme",
      "Open an image at full size.",
      "Görseli tam boyutta aç.",
      "click-expand",
    ],
  ].map((row) => [
    row[tr ? 1 : 0],
    row[tr ? 3 : 2],
    "/" + locale + "/docs/" + row[4],
  ]);
  return (
    <Overview
      tr={tr}
      pkg="@drapeui/image"
      title={tr ? "Drape Image belgeleri" : "Drape Image docs"}
      description={
        tr
          ? "React görsellerine yakınlaştırma, eğim ve tıklayarak büyütme özellikleri ekle."
          : "Add zoom, tilt and click-to-expand interactions to images in your React app."
      }
      groups={[
        { title: tr ? "Başlangıç" : "Get started", links: entries.slice(0, 3) },
        { title: tr ? "Özelleştir" : "Customize", links: entries.slice(3) },
      ]}
    >
      <ImageExample locale={locale} />
    </Overview>
  );
}
