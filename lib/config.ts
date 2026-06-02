/**
 * Public configuration for SpendSense landing page.
 * Defaults are production URLs. Override via env vars for local dev only.
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://spendsense.datnp.com',
  chatUrl: process.env.NEXT_PUBLIC_CHAT_URL ?? 'https://chat.spendsense.datnp.com',
  author: process.env.NEXT_PUBLIC_FOOTER_AUTHOR ?? 'datnp.com',
  name: 'SpendSense',
  repo: 'https://github.com/datnp1003/spendsense-landing',

  /** All SpendSense-related open-source repos */
  repos: [
    { name: 'Landing Page', url: 'https://github.com/datnp1003/spendsense-landing', desc: 'Next.js 16 + TailwindCSS' },
    { name: 'Backend API', url: 'https://github.com/datnp1003/spendsense-backend', desc: '.NET 8 + Clean Architecture' },
    { name: 'CMS Admin', url: 'https://github.com/datnp1003/spendsense-cms', desc: 'Next.js 16 + shadcn/ui' },
    { name: 'Web Chatbox', url: 'https://github.com/datnp1003/spendsense-chatbox', desc: 'Next.js 16 + AI Chat' },
    { name: 'Mobile App', url: 'https://github.com/datnp1003/spendsense-mobile', desc: 'React Native (Expo)' },
  ],
} as const;
