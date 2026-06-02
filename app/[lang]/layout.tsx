import { locales, type Locale, getDictionary } from '@/lib/i18n';
import { siteConfig } from '@/lib/config';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = lang === 'en' ? 'en' : 'vi';
  const dict = getDictionary(locale);
  const isVi = locale === 'vi';

  return {
    title: dict['seo.title'] as string,
    description: dict['seo.description'] as string,
    keywords: dict['seo.keywords'] as string,
    openGraph: {
      title: dict['seo.ogTitle'] as string,
      description: dict['seo.ogDescription'] as string,
      url: isVi ? siteConfig.url : `${siteConfig.url}/en`,
      siteName: siteConfig.name,
      locale: isVi ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    alternates: {
      languages: {
        vi: siteConfig.url,
        en: `${siteConfig.url}/en`,
      },
      canonical: isVi ? siteConfig.url : `${siteConfig.url}/en`,
    },
  };
}

export default function LangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
