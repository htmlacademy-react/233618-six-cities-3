enum AppRoute {
  ROOT = '/',
  LOGIN = '/login',
  FAVORITES = '/favorites',
  OFFER = '/offer/:id',
  NOT_FOUND = '*',
}

enum ApiRoute {
  OFFERS = '/offers',
  COMMENTS = '/comments',
  FAVORITE = '/favorite',
  LOGIN = '/login',
  LOGOUT = '/logout',
}

enum AuthorizationStatus {
  AUTH = 'AUTH',
  NO_AUTH = 'NO_AUTH',
  UNKNOWN = 'UNKNOWN',
}

enum NameSpace {
  DATA = 'DATA',
  USER = 'USER',
  APP = 'APP',
}

const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;

const SortingTypes = {
  POPULAR: 'Popular',
  PRICE_UP: 'Price: low to high',
  PRICE_DOWN: 'Price: high to low',
  TOP_RATED: 'Top rated first',
} as const;

const SRC_MARKER_DEFAULT = '../img/pin.svg';
const SRC_MARKER_CURRENT = '../img/pin-active.svg';
const NEAR_OFFERS_LIST_ITEMS_COUNT = 3;
const OFFER_GALLERY_IMAGES_COUNT = 6;
const OFFER_REVIEWS_LIST_ITEMS_COUNT = 10;

export {
  AppRoute,
  ApiRoute,
  AuthorizationStatus,
  NameSpace,
  CITIES,
  SRC_MARKER_CURRENT,
  SRC_MARKER_DEFAULT,
  SortingTypes,
  NEAR_OFFERS_LIST_ITEMS_COUNT,
  OFFER_GALLERY_IMAGES_COUNT,
  OFFER_REVIEWS_LIST_ITEMS_COUNT,
};
