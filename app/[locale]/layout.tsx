import { docs } from "@/.velite";
import { Site } from "./site";
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const variants = docs
    .filter((d) => d.locale === locale && d.slug !== "getting-started")
    .map((d) => ({ title: d.title, href: "/" + locale + "/docs/" + d.slug }));
  return (
    <Site locale={locale} variants={variants}>
      {children}
    </Site>
  );
}
