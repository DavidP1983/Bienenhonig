import { Drawer } from '@/shared/utils/antdComponents';
import type { DrawerProps } from 'antd';

export const ReusableDrawer = ({
  title,
  open,
  onClose,
  placement,
  classNames,
  children,
  width,
}: DrawerProps) => {
  return (
    <Drawer
      closable
      destroyOnClose
      title={title}
      width={width}
      placement={placement}
      open={open}
      onClose={onClose}
      classNames={classNames}>
      {children}
    </Drawer>
  );
};
