import { LocationType } from '@/entities/location';
import { ScrollToTop } from '@/shared/ui';
import { Location } from '@/widgets/Location';

export const LocationPage = (props: LocationType) => {
  return (
    <div>
      <div className="container">
        <Location {...props} />
        <ScrollToTop />
      </div>
    </div>
  );
};
