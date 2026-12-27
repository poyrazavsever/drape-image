import { ImageExample } from "@/app/components/ImageExample";
import { docs } from "@/.velite";
import { notFound } from "next/navigation";
import { MDXContent } from "@/app/components/mdx/MdxProvider";
import { ArticleHeader } from "@/web/shell";

type Props = { params: Promise<{ locale: string; slug: string[] }> };

export function generateStaticParams() {
  return docs.map((d: any) => {
    const slugArray = typeof d.slug === "string" ? d.slug.split("/") : [];

    return {
      locale: d.locale,
      slug: slugArray,
    };
  });
}

export default async function DocPage({ params }: Props) {
  const { locale, slug } = await params;

  if (!slug || !Array.isArray(slug)) {
    return notFound();
  }

  const slugPath = slug.join("/");
  const doc = docs.find((d: any) => d.locale === locale && d.slug === slugPath);

  if (!doc) return notFound();

  return (
    <article className="w-full min-w-0 max-w-none overflow-hidden">
      <ArticleHeader title={doc.title} description={doc.description} />
      <ImageExample key={slugPath} locale={locale} slug={slugPath} />
      <div className="customMd">
        {/* Try MDX rendering first, fallback to simple content */}
        <MDXContent code={doc.body} />
      </div>
    </article>
  );
}
