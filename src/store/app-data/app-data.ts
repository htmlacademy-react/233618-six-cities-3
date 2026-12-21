import { createSlice } from '@reduxjs/toolkit';
import { NameSpace } from '../../const';
import {
  fetchOffersAction,
  fetchFavoritesOffersAction,
  toggleOfferIsFavoriteAction,
  logoutAction,
} from '../api-actions';
import type { AppData } from '../../types/state';

const initialState: AppData = {
  offers: [],
  favoritesOffers: [],
  isOffersDataLoading: false,
  hasError: false,
};

const appData = createSlice({
  name: NameSpace.DATA,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersDataLoading = true;
        state.hasError = false;
      })
      .addCase(fetchOffersAction.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersDataLoading = false;
      })
      .addCase(fetchOffersAction.rejected, (state) => {
        state.isOffersDataLoading = false;
        state.hasError = true;
      })
      .addCase(fetchFavoritesOffersAction.fulfilled, (state, action) => {
        state.favoritesOffers = action.payload;
      })
      .addCase(toggleOfferIsFavoriteAction.fulfilled, (state, action) => {
        const { id, isFavorite } = action.payload;
        const targetOffer = state.offers.find((offer) => offer.id === id);
        if (targetOffer) {
          targetOffer.isFavorite = isFavorite;
        }
        if (isFavorite) {
          if (
            targetOffer &&
            !state.favoritesOffers.some((offer) => offer.id === id)
          ) {
            state.favoritesOffers.push(targetOffer);
          }
        } else {
          state.favoritesOffers = state.favoritesOffers.filter(
            (offer) => offer.id !== id,
          );
        }
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.favoritesOffers = [];
        state.offers.forEach((offer) => {
          offer.isFavorite = false;
        });
      });
  },
});

export { appData };
