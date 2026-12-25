import type { Offer, FullOffer } from '../types/offers';
import type { Review } from '../types/reviews';
import type { UserData } from '../types/user';
import { ThunkDispatch } from 'redux-thunk';
import type { State } from '../types/state';
import { createApi } from '../services/api';
import { Action } from 'redux';

type AppThunkDispatch = ThunkDispatch<
  State,
  ReturnType<typeof createApi>,
  Action
>;

const makeFakeUser = (): UserData => ({
  name: 'User',
  avatarUrl: 'https://mock.com/user/7.jpg',
  isPro: true,
  email: 'user@example.com',
  token: 'ggh43gh-n3n43j99jkjk',
});

const makeFakeOffer = (): Offer => ({
  id: 'f28d36ec-8042-47f2-9d86-270814f3dc19',
  title: 'The house among olive ',
  type: 'house',
  price: 325,
  previewImage: 'https://mock.com/hotel/7.jpg',
  city: {
    name: 'Brussels',
    location: {
      latitude: 50.846557,
      longitude: 4.351697,
      zoom: 13,
    },
  },
  location: {
    latitude: 50.837557,
    longitude: 4.339697,
    zoom: 16,
  },
  isFavorite: false,
  isPremium: false,
  rating: 1.3,
});

const makeFakeFullOffer = (): FullOffer => {
  const { previewImage, ...offer } = makeFakeOffer();

  return {
    ...offer,
    description: 'A quiet cozy and picturesque place',
    images: [previewImage],
    goods: ['Wi-Fi', 'Kitchen'],
    host: {
      name: 'Angelina',
      avatarUrl: 'https://mock.com/user/1.jpg',
      isPro: true,
    },
    bedrooms: 3,
    maxAdults: 4,
  };
};

const makeFakeReview = (): Review => ({
  id: 'b67ddfd5-b953-4a30-8c8d-bd083cd6b62a',
  comment: 'A great place to stay for a few days',
  date: '2024-05-15T12:00:00.000Z',
  rating: 4,
  user: {
    name: 'Oliver',
    avatarUrl: 'https://mock.com/user/2.jpg',
    isPro: false,
  },
});

const extractActionsTypes = (actions: Action<string>[]) =>
  actions.map(({ type }) => type);

export {
  makeFakeUser,
  makeFakeOffer,
  makeFakeFullOffer,
  makeFakeReview,
  extractActionsTypes,
};
export type { AppThunkDispatch };
