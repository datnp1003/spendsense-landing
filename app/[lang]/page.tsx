import { Locale, getDictionary } from '@/lib/i18n';
import { Nav } from '@/components/nav';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { HowItWorks } from '@/components/how-it-works';
import { AiTones } from '@/components/ai-tones';
import { DashboardPreview } from '@/components/dashboard-preview';
import { OpenSource } from '@/components/open-source';
import { Cta } from '@/components/cta';
import { Footer } from '@/components/footer';

export default function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  return <HomePageContent params={params} />;
}

async function HomePageContent({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = lang === 'en' ? 'en' : 'vi';
  const dict = getDictionary(locale);

  return (
    <>
      <Nav dict={dict} locale={locale} />
      <main className="pt-24">
        <Hero dict={dict} />
        <FeatureGrid dict={dict} />
        <HowItWorks dict={dict} />
        <AiTones dict={dict} lang={locale} />
        <DashboardPreview dict={dict} />
        <OpenSource dict={dict} />
        <Cta dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
