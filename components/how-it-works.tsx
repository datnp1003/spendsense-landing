'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type Dictionary = Record<string, string | string[]>;

export function HowItWorks({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="bg-surface-lowest py-16 md:py-24">
      <div className="px-4 md:px-8 max-w-screen-2xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-headline-lg mb-2">{t('steps.headline')}</h2>
          <p className="text-body-md text-on-surface-variant">{t('steps.subtext')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {[1, 2, 3].map((n, i) => (
            <motion.div
              key={n}
              className="text-center relative"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
            >
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/40 relative z-10">
                <span className="text-data-lg text-primary">{n}</span>
              </div>
              <h4 className="text-headline-sm mb-3">{t(`steps.step${n}.title`)}</h4>
              {n === 1 ? (
                <div className="glass-card-static p-4 rounded-xl inline-block">
                  <p className="text-label-sm italic">
                    {t(`steps.step1.example`)}
                  </p>
                </div>
              ) : (
                <p className="text-body-md text-on-surface-variant px-4">
                  {t(`steps.step${n}.desc`)}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
