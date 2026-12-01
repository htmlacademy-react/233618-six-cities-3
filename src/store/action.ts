import { createAction } from '@reduxjs/toolkit';
import type { Offer, CityName } from '../types/offers';
import type { SortingType } from '../types/sorting';

const setCity = createAction('setCity', (city: CityName) => ({
  payload: city,
}));

const setOffers = createAction('setOffers', (offers: Offer[]) => ({
  payload: offers,
}));

const setSortingType = createAction(
  'setSortingType',
  (sortingType: SortingType) => ({ payload: sortingType }),
);

export { setCity, setOffers, setSortingType };
