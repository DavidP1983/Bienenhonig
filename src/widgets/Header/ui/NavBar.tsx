'use client';
import { usePathname } from '@/i18n/navigation';
import { navigation } from '@/shared/config/navigation';
import { NavBarItem } from '@/shared/ui';
import { useTranslations } from 'next-intl';

import styles from './Header.module.scss';

export const Navbar = () => {
  const t = useTranslations('Navbar');
  const pathname = usePathname();

  return (
    <nav
      className={styles.navbar}
      aria-label="Desktop Navigation">
      <svg
        className={styles.navBorder}
        viewBox="0 0 600 80"
        preserveAspectRatio="none"
        aria-hidden="true">
        <path
          d="M 30 1 L 570 1 L 599 40 L 570 79 L 30 79 L 1 40 Z"
          fill="none"
          stroke="rgba(220, 177, 103, 0.7)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <ul className={styles.navList}>
        {navigation.map((item) => {
          const isActive = pathname === item.path;
          return (
            <li
              className={isActive ? styles.active : styles.links}
              key={item.id}>
              <NavBarItem
                {...item}
                title={t(item.translationKey)}
                isActive={isActive}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
