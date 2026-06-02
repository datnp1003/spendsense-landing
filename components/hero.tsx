'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/config';

type Dictionary = Record<string, string | string[]>;

const icons: Record<string, string> = {
  chat: '💬',
  speed: '⚡',
  tone: '🎭',
  dashboard: '📊',
  i18n: '🌐',
  login: '🔒',
};

const iconKeys = ['chat', 'speed', 'tone', 'dashboard', 'i18n', 'login'];

export function Hero({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ta = (key: string) => dict[key] as string[];
  const typingWords = ta('hero.typing');

  return (
    <section className="px-4 md:px-8 max-w-screen-2xl mx-auto text-center py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="font-bold text-display-lg mb-6 max-w-4xl mx-auto">
          {t('hero.headline')}{' '}
          <span className="text-gradient">{t('hero.headlineHighlight')}</span>
        </h1>

        <Typewriter words={typingWords} />

        <p className="text-body-md text-on-surface-variant max-w-2xl mx-auto mb-10">
          {t('hero.subtext')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            className="bg-primary-container text-primary-fixed-on px-6 py-3.5 rounded-xl font-semibold text-headline-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all active:scale-95"
            href={siteConfig.chatUrl}
          >
            🚀 {t('hero.primaryCta')}
          </a>
          <button className="glass-card text-primary px-6 py-3.5 rounded-xl font-semibold text-headline-sm flex items-center justify-center gap-2 active:scale-95">
            📱 {t('hero.secondaryCta')}
          </button>
        </div>

        <motion.div
          className="max-w-5xl mx-auto p-1 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <div className="bg-surface-lowest rounded-[22px] overflow-hidden shadow-2xl relative">
            <div className="h-[300px] md:h-[500px] flex items-center justify-center bg-gradient-to-b from-surface-container-high/50 to-surface-lowest">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <span className="text-2xl">💬</span>
                </div>
                <p className="text-headline-sm font-semibold text-primary mb-2">SpendSense</p>
                <p className="text-label-sm text-on-surface-variant/60">
                  {t('hero.secondaryCta')}
                </p>
                <div className="flex gap-3 justify-center mt-6">
                  <div className="w-20 h-8 rounded-full bg-primary/10 border border-primary/30" />
                  <div className="w-20 h-8 rounded-full bg-white/5 border border-white/10" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState('');
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!mountedRef.current) return;
      const full = words[indexRef.current];
      const isDeleting = deletingRef.current;

      if (isDeleting) {
        charRef.current--;
      } else {
        charRef.current++;
      }

      setText(full.substring(0, charRef.current));

      let speed = isDeleting ? 50 : 150;

      if (!isDeleting && charRef.current === full.length) {
        deletingRef.current = true;
        speed = 2000;
      } else if (isDeleting && charRef.current === 0) {
        deletingRef.current = false;
        indexRef.current = (indexRef.current + 1) % words.length;
        speed = 500;
      }

      timeout = setTimeout(tick, speed);
    };

    timeout = setTimeout(tick, 500);
    return () => {
      mountedRef.current = false;
      clearTimeout(timeout);
    };
  }, [words]);

  return (
    <div className="h-12 mb-6 text-data-lg text-secondary inline-flex items-center">
      <span className="cursor">{text}</span>
    </div>
  );
}
