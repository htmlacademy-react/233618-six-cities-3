import { createReducer } from '@reduxjs/toolkit';
import {
  setCity,
  setSortingType,
  loadOffers,
  setOffersDataLoadingStatus,
  requireAuthorization,
  setError,
  setUserData,
} from './action';
import {
  INITIAL_CITY,
  DEFAULT_SORTING_TYPE,
  AuthorizationStatus,
} from '../const';
import type { Offer } from '../types/offers';
import type { SortingType } from '../types/sorting';
import type { UserData } from '../types/user';

type InitialState = {
  city: string;
  offers: Offer[];
  sortingType: SortingType;
  isOffersDataLoading: boolean;
  authorizationStatus: AuthorizationStatus;
  error: string | null;
  user: UserData | null;
};

const initialState: InitialState = {
  city: INITIAL_CITY,
  offers: [],
  sortingType: DEFAULT_SORTING_TYPE,
  isOffersDataLoading: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  error: null,
  user: null,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setSortingType, (state, action) => {
      state.sortingType = action.payload;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setOffersDataLoadingStatus, (state, action) => {
      state.isOffersDataLoading = action.payload;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setError, (state, action) => {
      state.error = action.payload;
    })
    .addCase(setUserData, (state, action) => {
      state.user = action.payload;
    });
});

export { reducer };
