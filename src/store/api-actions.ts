import { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { redirectToRoute } from './action';
import { saveToken, dropToken } from '../services/token';
import { ApiRoute, AppRoute } from '../const';
import type { AppDispatch, State } from '../types/state';
import type { Offer, FullOffer } from '../types/offers';
import type { AuthData } from '../types/auth-data';
import type { UserData } from '../types/user';

const fetchOffersAction = createAsyncThunk<
  Offer[],
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('data/fetchOffers', async (_arg, { extra: api }) => {
  const { data } = await api.get<Offer[]>(ApiRoute.OFFERS);
  return data;
});

const fetchFavoritesOffersAction = createAsyncThunk<
  Offer[],
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('data/fetchFavoritesOffers', async (_arg, { extra: api }) => {
  const { data } = await api.get<Offer[]>(ApiRoute.FAVORITE);
  return data;
});

const toggleOfferIsFavoriteAction = createAsyncThunk<
  FullOffer,
  Offer | FullOffer,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('data/toggleOfferIsFavorite', async (offer, { extra: api }) => {
  const { data } = await api.post<FullOffer>(
    `${ApiRoute.FAVORITE}/${offer.id}/${Number(!offer.isFavorite)}`,
  );
  return data;
});

const checkAuthAction = createAsyncThunk<
  UserData,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('user/checkAuth', async (_arg, { dispatch, extra: api }) => {
  const { data } = await api.get<UserData>(ApiRoute.LOGIN);
  dispatch(fetchFavoritesOffersAction());
  return data;
});

const loginAction = createAsyncThunk<
  UserData,
  AuthData,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'user/login',
  async ({ login: email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<UserData>(ApiRoute.LOGIN, {
      email,
      password,
    });

    saveToken(data.token);
    dispatch(fetchFavoritesOffersAction());
    dispatch(redirectToRoute(AppRoute.ROOT));
    return data;
  },
);

const logoutAction = createAsyncThunk<
  void,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>('user/logout', async (_arg, { extra: api }) => {
  await api.delete(ApiRoute.LOGOUT);
  dropToken();
});

export {
  fetchOffersAction,
  fetchFavoritesOffersAction,
  toggleOfferIsFavoriteAction,
  checkAuthAction,
  loginAction,
  logoutAction,
};
