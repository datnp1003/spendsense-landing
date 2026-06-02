'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import { siteConfig } from '@/lib/config';

type Dictionary = Record<string, string | string[]>;

export function Cta({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className="px-4 md:px-8 py-16 md:py-24"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto glass-card rounded-[40px] p-8 md:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

        <h2 className="text-headline-lg md:text-display-lg mb-6 relative z-10">
          {t('cta.headline')}
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10 relative z-10">
          <Step icon="🔑" text={t('cta.step1')} />
          <Arrow />
          <Step icon="💬" text={t('cta.step2')} />
          <Arrow />
          <Step icon="🤖" text={t('cta.step3')} />
        </div>

        <a
          className="bg-primary-container text-primary-fixed-on px-8 py-4 rounded-xl text-headline-sm font-bold inline-flex items-center gap-2 active:scale-95 transition-all hover:shadow-[0_0_24px_rgba(245,158,11,0.35)] relative z-10"
          href={siteConfig.chatUrl}
        >
          {t('cta.button')} →
        </a>

        {/* App store badges */}
        <div className="flex justify-center gap-4 mt-10 relative z-10">
          <div className="h-10 px-6 rounded-lg bg-white/10 border border-white/10 flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
            <span className="text-lg">🍎</span>
            <span className="text-label-sm">App Store</span>
          </div>
          <div className="h-10 px-6 rounded-lg bg-white/10 border border-white/10 flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
            <span className="text-lg">▶️</span>
            <span className="text-label-sm">Google Play</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function Step({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xl">{icon}</span>
      <span className="text-body-md">{text}</span>
    </div>
  );
}

function Arrow() {
  return (
    <span className="text-on-surface-variant text-label-sm hidden md:block">→</span>
  );
}
