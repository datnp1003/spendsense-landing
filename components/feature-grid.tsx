'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type Dictionary = Record<string, string | string[]>;

const icons: Record<string, string> = {
  chat: '💬',
  speed: '⚡',
  tone: '🎭',
  dashboard: '📊',
  i18n: '🌐',
  login: '🔒',
};

const featureKeys = ['chat', 'speed', 'tone', 'dashboard', 'i18n', 'login'];

export function FeatureGrid({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="px-4 md:px-8 max-w-screen-2xl mx-auto py-16 md:py-24">
      <motion.div
        ref={ref}
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-headline-lg mb-2">{t('features.headline')}</h2>
        <p className="text-body-md text-on-surface-variant">{t('features.subtext')}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureKeys.map((key, i) => (
          <motion.div
            key={key}
            className="glass-card p-6 rounded-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 * i, duration: 0.5 }}
          >
            <span className="text-4xl mb-4 block">{icons[key]}</span>
            <h3 className="text-headline-sm mb-2">{t(`features.${key}.title`)}</h3>
            <p className="text-body-md text-on-surface-variant">{t(`features.${key}.desc`)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
