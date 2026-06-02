'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Tone = 'friendly' | 'light' | 'heavy' | 'serious' | 'mentor';

interface ToneContent {
  label: string;
  emoji: string;
  responseVi: string;
  responseEn: string;
}

const toneData: Record<Tone, ToneContent> = {
  friendly: {
    label: 'Friendly',
    emoji: '🥰',
    responseVi:
      'Đã ghi nhận 35,000đ cho Trà sữa nhé! Chúc bạn ngon miệng nha. ✨',
    responseEn:
      'Logged 35,000 VND for Bubble Tea! Enjoy your treat. ✨',
  },
  light: {
    label: 'Light Roast',
    emoji: '😏',
    responseVi:
      'Ok, 35k trà sữa đã vào sổ. Uống vừa thôi không lại béo nhé! 😉',
    responseEn:
      "Alright, 35k bubble tea logged. Don't overdo it! 😉",
  },
  heavy: {
    label: 'Heavy Roast',
    emoji: '💀',
    responseVi:
      'Lại trà sữa? 35k này tích lại là mua được cổ phiếu rồi đấy. Cứ thế này thì bao giờ mới giàu? 🙄',
    responseEn:
      "Bubble tea again? At this rate you'll retire at 80. 35k logged. 🙄",
  },
  serious: {
    label: 'Serious',
    emoji: '😐',
    responseVi:
      'Đã xác nhận giao dịch: 35,000 VND. Danh mục: Ăn uống. Số dư đã cập nhật.',
    responseEn:
      'Transaction confirmed: 35,000 VND. Category: Food & Drinks. Balance updated.',
  },
  mentor: {
    label: 'Mentor',
    emoji: '🧠',
    responseVi:
      '35k cho niềm vui nhỏ cũng tốt, nhưng hãy nhớ hạn mức ăn uống tuần này chỉ còn 200k thôi nhé. Cố lên!',
    responseEn:
      "35k for a small joy is fine, but remember your food budget this week only has 200k left. Stay strong!",
  },
};

const toneKeys: Tone[] = ['friendly', 'light', 'heavy', 'serious', 'mentor'];

export function AiTones({ dict, lang }: { dict: Record<string, string | string[]>; lang: 'vi' | 'en' }) {
  const t = (key: string) => dict[key] as string;
  const [active, setActive] = useState<Tone>('friendly');

  const current = toneData[active];

  return (
    <section className="px-4 md:px-8 max-w-4xl mx-auto py-16 md:py-24">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-headline-lg mb-2">{t('tones.headline')}</h2>
        <p className="text-body-md text-on-surface-variant">{t('tones.subtext')}</p>
      </motion.div>

      <div className="glass-card-static rounded-2xl overflow-hidden">
        {/* Tabs */}
        <div className="flex flex-wrap border-b border-white/10">
          {toneKeys.map((tone) => (
            <button
              key={tone}
              className={`flex-1 min-w-[80px] py-4 text-label-sm hover:bg-white/5 transition-colors border-b-2 ${
                active === tone
                  ? 'border-primary text-primary'
                  : 'border-transparent text-on-surface-variant'
              }`}
              onClick={() => setActive(tone)}
            >
              {toneData[tone].emoji} {toneData[tone].label}
            </button>
          ))}
        </div>

        {/* Chat area */}
        <div className="p-6 md:p-8 bg-surface-container-low min-h-[180px] flex flex-col gap-4">
          {/* User message */}
          <div className="flex justify-end">
            <div className="bg-primary/20 text-primary px-4 py-3 rounded-2xl rounded-tr-none max-w-xs">
              <p className="text-body-md">{t('tones.transaction')}</p>
            </div>
          </div>

          {/* AI response */}
          <div className="flex justify-start items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-xs">🤖</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="glass-card-static p-4 rounded-2xl rounded-tl-none max-w-md border-primary/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <p className="text-body-md">
                  {lang === 'vi' ? current.responseVi : current.responseEn}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
