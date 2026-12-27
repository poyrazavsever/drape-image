import { getDictionary, type Locale } from "@/app/lib/i18n";
import { CodeExamples } from "@/app/components/showcase/CodeExamples";
import { InteractivePlayground } from "@/app/components/showcase/InteractivePlayground";
type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return (
    <>
      <InteractivePlayground locale={locale} dict={dict} />
      <CodeExamples locale={locale} dict={dict} />
    </>
  );
}
