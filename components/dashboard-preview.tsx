'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

type Dictionary = Record<string, string | string[]>;

export function DashboardPreview({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="dashboard" className="px-4 md:px-8 max-w-screen-2xl mx-auto py-16 md:py-24">
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-headline-lg mb-6">{t('dashboard.headline')}</h2>
          <ul className="space-y-4">
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-start gap-3">
                <span className="text-secondary mt-0.5">✅</span>
                <p className="text-body-md text-on-surface-variant">{t(`dashboard.check${n}`)}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass-card-static rounded-3xl p-6 md:p-8 border-white/5 relative overflow-hidden">
            {/* Mock header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                  {t('dashboard.balance')}
                </p>
                <h3 className="text-data-lg text-secondary">
                  {t('dashboard.balanceAmount')} <span className="text-sm font-normal text-on-surface-variant">VND</span>
                </h3>
              </div>
              <div className="flex gap-2">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">🔔</div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">⚙️</div>
              </div>
            </div>

            {/* Category stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-surface-container-high border border-white/5">
                <p className="text-label-sm text-on-surface-variant">{t('dashboard.food')}</p>
                <p className="text-data-md text-primary">3.200.000</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-high border border-white/5">
                <p className="text-label-sm text-on-surface-variant">{t('dashboard.transport')}</p>
                <p className="text-data-md text-primary">850.000</p>
              </div>
            </div>

            {/* Bar chart mock */}
            <div className="h-48 flex items-end justify-between gap-2 px-4">
              {[40, 65, 90, 50, 75, 55, 85].map((h, i) => (
                <motion.div
                  key={i}
                  className={`w-full rounded-t-lg ${h === 90 ? 'bg-primary' : 'bg-primary/20'}`}
                  initial={{ height: 0 }}
                  animate={inView ? { height: `${h}%` } : { height: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
