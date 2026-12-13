import { Collapse } from '@/shared/utils/antdComponents';
import type { CollapseProps } from 'antd';

import styles from './Accordion.module.scss';

interface AccordionProps {
  items: CollapseProps['items'];
  defaultActiveKey?: string[];
}

export const Accordion = ({ items, defaultActiveKey }: AccordionProps) => {
  return (
    <div className={styles.accordion}>
      <Collapse
        items={items}
        defaultActiveKey={defaultActiveKey}
      />
    </div>
  );
};
