import { createAction } from '@reduxjs/toolkit';
import { AuthorizationStatus, AppRoute } from '../const';
import type { Offer, CityName } from '../types/offers';
import type { SortingType } from '../types/sorting';
import type { UserData } from '../types/user';

const setCity = createAction('setCity', (city: CityName) => ({
  payload: city,
}));

const setSortingType = createAction(
  'setSortingType',
  (sortingType: SortingType) => ({ payload: sortingType }),
);

const loadOffers = createAction<Offer[]>('loadOffers');
const setOffersDataLoadingStatus = createAction<boolean>(
  'setOffersDataLoadingStatus',
);
const requireAuthorization = createAction<AuthorizationStatus>(
  'requireAuthorization',
);

const setError = createAction<string | null>('setError');
const setUserData = createAction<UserData | null>('setUserData');
const redirectToRoute = createAction<AppRoute>('redirectToRoute');

export {
  setCity,
  setSortingType,
  loadOffers,
  setOffersDataLoadingStatus,
  requireAuthorization,
  setError,
  setUserData,
  redirectToRoute,
};
