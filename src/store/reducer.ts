import { createReducer } from '@reduxjs/toolkit';
import { setCity, setOffers, setSortingType } from './action';
import { INITIAL_CITY, DEFAULT_SORTING_TYPE } from '../const';
import type { Offer } from '../types/offers';
import type { SortingType } from '../types/sorting';

const initialState = {
  city: INITIAL_CITY,
  offers: [] as Offer[],
  sortingType: DEFAULT_SORTING_TYPE as SortingType,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setSortingType, (state, action) => {
      state.sortingType = action.payload;
    });
});

export { reducer };
