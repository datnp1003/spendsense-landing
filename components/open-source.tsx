'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { siteConfig } from '@/lib/config';

type Dictionary = Record<string, string | string[]>;

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function OpenSource({ dict }: { dict: Dictionary }) {
  const t = (key: string) => dict[key] as string;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="px-4 md:px-8 max-w-screen-2xl mx-auto py-16 md:py-24">
      <motion.div
        ref={ref}
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 mb-3 text-primary">
          <GitHubIcon /> <span className="text-label-sm tracking-wider uppercase">{t('opensource.eyebrow')}</span>
        </div>
        <h2 className="text-headline-lg mb-2">{t('opensource.headline')}</h2>
        <p className="text-body-md text-on-surface-variant">{t('opensource.subtext')}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {siteConfig.repos.map((repo, i) => (
          <motion.a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card p-5 rounded-xl flex items-start gap-4 group"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 * i, duration: 0.4 }}
          >
            <div className="mt-0.5 text-primary group-hover:text-primary-container transition-colors">
              <GitHubIcon />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-headline-sm truncate">{repo.name}</h4>
                <span className="text-label-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </div>
              <p className="text-body-md text-on-surface-variant">{repo.desc}</p>
              <div className="flex items-center gap-1 mt-2 text-label-sm text-on-surface-variant/50">
                <StarIcon /> {t('opensource.viewCode')}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
