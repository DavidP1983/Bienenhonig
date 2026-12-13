import { Alert } from '@/shared/utils/antdComponents';

type StatusMessageProps = React.ComponentProps<typeof Alert>;

export const StatusMessage = ({
  message,
  type,
  description,
}: StatusMessageProps) => (
  <Alert
    type={type}
    showIcon
    message={message}
    description={description}
    style={{ marginBottom: '30px' }}
  />
);
