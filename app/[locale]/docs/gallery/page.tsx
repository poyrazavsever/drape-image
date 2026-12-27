import { getDictionary, type Locale } from "@/app/lib/i18n";
import { ShowcaseHero } from "@/app/components/showcase/ShowcaseHero";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ShowcasePage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      {/* Hero Section */}
      <ShowcaseHero locale={locale} dict={dict} />
    </>
  );
}
