export type HoneyFlavorPreference = 'mild' | 'rich' | 'floral' | null;

export type HoneyRecommendedUse =
  'everyday' | 'tea' | 'baking' | 'breakfast' | 'gift';

export interface HoneyGuideAttributes {
  flavorPreference: HoneyFlavorPreference;
  recommendedUses: HoneyRecommendedUse[];
}
