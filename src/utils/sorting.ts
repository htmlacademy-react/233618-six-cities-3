import { SortingTypes } from '../const';
import type { Offer } from '../types/offers';

const Sorting = {
  [SortingTypes.POPULAR]: (offers: Offer[]) => offers,
  [SortingTypes.PRICE_UP]: (offers: Offer[]) =>
    offers.sort((offerA, offerB) => offerA.price - offerB.price),
  [SortingTypes.PRICE_DOWN]: (offers: Offer[]) =>
    offers.sort((offerA, offerB) => offerB.price - offerA.price),
  [SortingTypes.TOP_RATED]: (offers: Offer[]) =>
    offers.sort((offerA, offerB) => offerB.rating - offerA.rating),
};

export { Sorting };
