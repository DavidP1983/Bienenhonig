import { Link } from '@/i18n/navigation';

type NavigationProps = {
  title: string;
  path: string;
  className?: string;
  isActive: boolean;
  onClick?: () => void;
};

export const NavBarItem = ({ title, ...props }: NavigationProps) => {
  const { path, isActive, onClick, className } = props;
  return (
    <Link
      className={className}
      href={path}
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}>
      {title}
    </Link>
  );
};
