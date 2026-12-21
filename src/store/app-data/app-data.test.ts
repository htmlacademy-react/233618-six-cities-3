import { makeFakeOffer } from '../../utils/mocks';
import { fetchOffersAction, fetchFavoritesOffersAction } from '../api-actions';
import { appData } from './app-data';
import type { AppData } from '../../types/state';

describe('AppData Slice', () => {
  const emptyAction = { type: '' };
  const offer = makeFakeOffer();
  let state: AppData;

  beforeEach(() => {
    state = {
      offers: [],
      favoritesOffers: [],
      isOffersDataLoading: false,
      hasError: false,
    };
  });
  it('should return initial state with empty action', () => {
    const result = appData.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const result = appData.reducer(undefined, emptyAction);

    expect(result).toEqual(state);
  });

  it('should set "isOffersDataLoading" to "true", "hasError" to "false" with "fetchOffersAction.pending"', () => {
    state.isOffersDataLoading = true;

    const result = appData.reducer(undefined, fetchOffersAction.pending);

    expect(result).toEqual(state);
  });

  it('should set "offers" to array with offer, "isOffersDataLoading" to "false" with "fetchOffersAction.fullfilled"', () => {
    state.offers = [offer];

    const result = appData.reducer(
      undefined,
      fetchOffersAction.fulfilled([offer], '', undefined),
    );

    expect(result).toEqual(state);
  });

  it('should set "isOffersDataLoading" to "false", "hasError" to "true" with "fetchOffersAction.rejected"', () => {
    state.hasError = true;

    const result = appData.reducer(undefined, fetchOffersAction.rejected);

    expect(result).toEqual(state);
  });

  it('should set "favorites offers" to array with offer with "fetchFavoritesOffersAction.fulfilled"', () => {
    state.favoritesOffers = [offer];

    const result = appData.reducer(
      undefined,
      fetchFavoritesOffersAction.fulfilled([offer], '', undefined),
    );

    expect(result).toEqual(state);
  });
});
