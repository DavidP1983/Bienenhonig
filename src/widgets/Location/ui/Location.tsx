import type { LocationType } from '@/entities/location/model/type';
import { useTranslations } from 'next-intl';
import { getAccordionItems } from '../model/accordionItems';
import { LocationGallery } from './LocationGallery';
import { LocationHero } from './LocationHero';
import { LocationReason } from './LocationReason';
import { RecipesAccordion } from './RecipesAccordion';

export const Location = ({
  title,
  city,
  info,
  description,
  galleryImage,
}: LocationType) => {
  const t = useTranslations('LocationAccordion');
  const accordionItems = getAccordionItems(t);

  return (
    <>
      <LocationHero
        city={city}
        info={info}
        galleryImage={galleryImage}
        title={title}
      />
      <LocationReason description={description} />
      <LocationGallery galleryImage={galleryImage} />
      <RecipesAccordion items={accordionItems} />
    </>
  );
};
