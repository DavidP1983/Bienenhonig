'use client';
import { useGSAP } from '@gsap/react';
import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';
import { textAnimation } from '../lib/textAnimation';

import styles from './Hero.module.scss';

export const Hero = () => {
  const t = useTranslations('Hero');
  const locale = useLocale();
  const words = t.raw('words') as string[];
  const myRef = useRef<HTMLUListElement>(null);

  const subtitle = locale === 'en' ? `${t('subtitle')}` : '';

  useGSAP(
    () => {
      if (myRef.current) {
        const elem = myRef.current.querySelectorAll(`.${styles.words} li`);
        const tl = textAnimation(elem);

        myRef.current.classList.add(styles.isReady);

        return () => tl.kill();
      }
    },
    { scope: myRef }
  );

  return (
    <div className={styles.hero}>
      <h1
        className={`title ${styles.heroTitle}`}
        id="home-page-title">
        {t('title')}{' '}
      </h1>
      <div className={`title ${styles.subtitle}`}>
        {subtitle}
        <ul
          className={styles.words}
          ref={myRef}>
          {words.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
