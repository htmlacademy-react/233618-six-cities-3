import { makeFakeOffer } from '../../utils/mocks';
import { NameSpace } from '../../const';
import {
  getOffers,
  getFavoritesOffers,
  getOffersDataLoadingStatus,
  getErrorStatus,
} from './selectors';
import type { AppData } from '../../types/state';

describe('AppData selectors', () => {
  const mockOffer = makeFakeOffer();
  const state = {
    [NameSpace.DATA]: {
      offers: [mockOffer],
      favoritesOffers: [mockOffer],
      isOffersDataLoading: false,
      hasError: false,
    } as AppData,
  };

  it('should return offers from state', () => {
    const { offers } = state[NameSpace.DATA];
    const result = getOffers(state);
    expect(result).toEqual(offers);
  });

  it('should return favotites offers from state', () => {
    const { favoritesOffers } = state[NameSpace.DATA];
    const result = getFavoritesOffers(state);
    expect(result).toEqual(favoritesOffers);
  });

  it('should return offers data loading status from state', () => {
    const { isOffersDataLoading } = state[NameSpace.DATA];
    const result = getOffersDataLoadingStatus(state);
    expect(result).toBe(isOffersDataLoading);
  });

  it('should return error status from state', () => {
    const { hasError } = state[NameSpace.DATA];
    const result = getErrorStatus(state);
    expect(result).toBe(hasError);
  });
});
