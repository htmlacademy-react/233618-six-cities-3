enum AppRoute {
  ROOT = '/',
  LOGIN = '/login',
  FAVORITES = '/favorites',
  OFFER = '/offer/:id',
  NOT_FOUND = '*',
}

enum APIRoute {
  Offers = '/offers',
  Comments = '/comments',
  Favorite = '/favorite',
  Login = '/login',
  Logout = '/logout',
}

enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;

const INITIAL_CITY = 'Paris';

const SortingTypes = {
  POPULAR: 'Popular',
  PRICE_UP: 'Price: low to high',
  PRICE_DOWN: 'Price: high to low',
  TOP_RATED: 'Top rated first',
} as const;

const DEFAULT_SORTING_TYPE = 'Popular';
const SRC_MARKER_DEFAULT = '../img/pin.svg';
const SRC_MARKER_CURRENT = '../img/pin-active.svg';
const TIMEOUT_SHOW_ERROR = 3000;

export {
  AppRoute,
  APIRoute,
  AuthorizationStatus,
  CITIES,
  SRC_MARKER_CURRENT,
  SRC_MARKER_DEFAULT,
  INITIAL_CITY,
  SortingTypes,
  DEFAULT_SORTING_TYPE,
  TIMEOUT_SHOW_ERROR,
};
