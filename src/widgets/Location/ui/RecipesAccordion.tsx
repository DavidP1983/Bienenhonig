import { Accordion } from '@/shared/ui';
import type { CollapseProps } from 'antd';
import { useTranslations } from 'next-intl';

import styles from './Location.module.scss';

interface AccordionProps {
  items: CollapseProps['items'];
}

export const RecipesAccordion = ({ items }: AccordionProps) => {
  const t = useTranslations('LocationAccordion');
  return (
    <section className={styles.accordion}>
      <h2 className="subtitle">{t('title')}</h2>
      <Accordion
        items={items}
        defaultActiveKey={['1']}
      />
    </section>
  );
};
