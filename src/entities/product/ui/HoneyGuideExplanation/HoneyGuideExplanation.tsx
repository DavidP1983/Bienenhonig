'use client';
import { Button } from '@/shared/utils/antdComponents';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { getHoneyGuideMatch } from '../../lib/getHoneyGuideMatch';
import type { HoneyGuideAttributes, Product } from '../../model/types';

import styles from '../ProductCard/ProductCard.module.scss';

interface Props {
  attributes: HoneyGuideAttributes;
  product: Product;
  productTitle: string;
}

export const HoneyGuideExplanation = ({
  attributes,
  product,
  productTitle,
}: Props) => {
  const t = useTranslations('ProductCard');
  const tHoneyGuide = useTranslations('HoneyGuide');

  const [isOpen, setIsOpen] = useState(false);

  /* Отображения предпочтения выбора в карточке */
  const honeyGuideMatch = attributes
    ? getHoneyGuideMatch(product, attributes)
    : null;

  const matchingUsesText =
    honeyGuideMatch?.matchingUses.map((use) =>
      tHoneyGuide(`recommendedUses.${use}`)
    ) ?? [];

  const flavorText = honeyGuideMatch?.flavorMatch
    ? tHoneyGuide(`flavors.${attributes!.flavorPreference}`)
    : null;

  const explanationText = (() => {
    if (matchingUsesText.length > 0 && flavorText) {
      return tHoneyGuide('explanation.both', {
        uses: matchingUsesText.join(', '),
        flavor: flavorText,
      });
    }

    if (matchingUsesText.length > 0) {
      return tHoneyGuide('explanation.uses', {
        uses: matchingUsesText.join(', '),
      });
    }

    if (flavorText) {
      return tHoneyGuide('explanation.flavor', {
        flavor: flavorText,
      });
    }

    return null;
  })();

  return (
    <div className={styles.honeyGuid}>
      <Button
        type="default"
        onClick={() => setIsOpen((prev) => !prev)}
        className={styles.honeyGuideButton}
        aria-expanded={isOpen}
        aria-controls="honey-guide-explanation">
        {isOpen ? t('hideExplanation') : t('showExplanation')}
      </Button>
      <div
        id="honey-guide-explanation"
        hidden={!isOpen}
        className={`${styles.honeyGuideExplanation} ${
          isOpen ? styles.open : ''
        }`}>
        <strong>{productTitle}</strong>
        <p>{explanationText}</p>
      </div>
    </div>
  );
};
