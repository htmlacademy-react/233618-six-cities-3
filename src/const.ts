enum AppRoute {
  ROOT = '/',
  LOGIN = '/login',
  FAVORITES = '/favorites',
  OFFER = '/offer/:id',
  NOT_FOUND = '*',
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

export {
  AppRoute,
  CITIES,
  SRC_MARKER_CURRENT,
  SRC_MARKER_DEFAULT,
  INITIAL_CITY,
  SortingTypes,
  DEFAULT_SORTING_TYPE,
};
