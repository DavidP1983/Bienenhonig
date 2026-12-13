import { useTranslations } from 'next-intl';
import { Categories } from '../Categories/Categories';
import { PriceRangeFilter } from '../PriceRangeFilter/PriceRangeFilter';
import { SelectFilter } from '../SelectFilter/SelectFilter';

import styles from './ProductFilter.module.scss';

export const ProductFilters = ({ enabled }: { enabled: boolean }) => {
  const t = useTranslations('ProductFilter');

  return (
    <aside className={styles.filters}>
      <section className={styles.filterSection}>
        <h3 className={styles.title}>{t('filterByCategory')}</h3>
        <Categories enabled={enabled} />
      </section>
      <section className={styles.filterSection}>
        <h3 className={styles.title}>{t('range')}</h3>
        <PriceRangeFilter />
      </section>
      <section className={styles.filterSection}>
        <h3 className={styles.title}>{t('sortBy')}</h3>
        <SelectFilter />
      </section>
    </aside>
  );
};
