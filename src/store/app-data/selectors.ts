import { NameSpace } from '../../const';
import type { State } from '../../types/state';
import type { Offer } from '../../types/offers';

const getOffers = (state: Pick<State, NameSpace.DATA>): Offer[] =>
  state[NameSpace.DATA].offers;
const getFavoritesOffers = (state: Pick<State, NameSpace.DATA>): Offer[] =>
  state[NameSpace.DATA].favoritesOffers;
const getOffersDataLoadingStatus = (
  state: Pick<State, NameSpace.DATA>,
): boolean => state[NameSpace.DATA].isOffersDataLoading;
const getErrorStatus = (state: Pick<State, NameSpace.DATA>): boolean =>
  state[NameSpace.DATA].hasError;

export {
  getOffers,
  getFavoritesOffers,
  getOffersDataLoadingStatus,
  getErrorStatus,
};
