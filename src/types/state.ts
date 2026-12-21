import { store } from '../store';
import { AuthorizationStatus } from '../const';
import type { UserData } from './user';
import type { Offer, City } from './offers';
import type { SortingType } from './sorting';

type UserProcess = {
  authorizationStatus: AuthorizationStatus;
  user: UserData | null;
};

type AppData = {
  offers: Offer[];
  favoritesOffers: Offer[];
  isOffersDataLoading: boolean;
  hasError: boolean;
};

type AppProcess = {
  city: City['name'];
  sortingType: SortingType;
};

type State = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export type { UserProcess, AppData, AppProcess, State, AppDispatch };
