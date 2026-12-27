"use client";
import { Shell, type Entry } from "@/web/shell";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
export function Site({
  children,
  locale,
  variants,
}: {
  children: React.ReactNode;
  locale: string;
  variants: Entry[];
}) {
  const { theme, setTheme } = useTheme();
  const tr = locale === "tr",
    home = "/" + locale,
    root = home + "/docs",
    start = root + "/getting-started",
    other = tr ? "en" : "tr";
  const groups = [
    {
      label: tr ? "Başlangıç" : "Get started",
      items: [
        { title: tr ? "Genel bakış" : "Overview", href: root },
        { title: tr ? "Kurulum" : "Installation", href: start },
      ],
    },
    { label: tr ? "Varyantlar" : "Variants", items: variants },
    {
      label: tr ? "Örnekler" : "Examples",
      items: [
        { title: tr ? "Deneme alanı" : "Playground", href: root + "/examples" },
        { title: tr ? "Galeri" : "Gallery", href: root + "/gallery" },
      ],
    },
  ];
  return (
    <Shell
      site={{
        id: "image",
        locale,
        home,
        start,
        groups,
        theme,
        chooseTheme: setTheme,
        resources: [
          groups[2].items[1],
          ...["zoom-on-hover", "tilt-on-hover", "click-expand"]
            .map((slug) => variants.find((v) => v.href === root + "/" + slug))
            .filter((v): v is Entry => !!v),
        ],
        tabs: [
          { title: tr ? "Belgeler" : "Documentation", href: root },
          { title: groups[1].label, href: root + "/hover-switch" },
          { title: groups[2].label, href: root + "/examples" },
        ],
        language: (
          <Link href={usePathname().replace(home, "/" + other)}>
            {other.toUpperCase()}
          </Link>
        ),
      }}
    >
      {children}
    </Shell>
  );
}
