import type { Offer } from '../types/offers';
import type { UserData } from '../types/user';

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

export { makeFakeUser, makeFakeOffer };
