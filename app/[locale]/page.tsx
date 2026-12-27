import { getDictionary, type Locale } from "@/app/lib/i18n";
import { HeroSection } from "@/app/components/sections/HeroSection";
type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return (
    <main>
      <HeroSection locale={locale} dict={dict} />
    </main>
  );
}
