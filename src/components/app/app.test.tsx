import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { withStore } from '../../utils/mock-component';
import { AppRoute, AuthorizationStatus, NameSpace } from '../../const';
import browserHistory from '../../browser-history';
import App from './app';

vi.mock('../../pages/main-screen/main-screen', () => ({
  default: () => <p>Main screen</p>,
}));
vi.mock('../../pages/login-screen/login-screen', () => ({
  default: () => <p>Login screen</p>,
}));
vi.mock('../../pages/favorites-screen/favorites-screen', () => ({
  default: () => <p>Favorites screen</p>,
}));
vi.mock('../../pages/offer-screen/offer-screen', () => ({
  default: () => <p>Offer screen</p>,
}));

type RenderAppOptions = {
  authorizationStatus?: AuthorizationStatus;
  isOffersDataLoading?: boolean;
  hasError?: boolean;
};

function renderApp(route: string, options: RenderAppOptions = {}) {
  const {
    authorizationStatus = AuthorizationStatus.NO_AUTH,
    isOffersDataLoading = false,
    hasError = false,
  } = options;
  browserHistory.push(route);
  const { withStoreComponent } = withStore(<App />, {
    [NameSpace.USER]: { authorizationStatus, user: null },
    [NameSpace.DATA]: {
      offers: [],
      favoritesOffers: [],
      isOffersDataLoading,
      hasError,
    },
  });

  render(withStoreComponent);
}

describe('Component: App', () => {
  it('should render loading screen when authorization is not checked', () => {
    renderApp(AppRoute.ROOT, {
      authorizationStatus: AuthorizationStatus.UNKNOWN,
    });

    expect(screen.getByText('Loading ...')).toBeInTheDocument();
  });

  it('should render loading screen when offers are loading', () => {
    renderApp(AppRoute.ROOT, { isOffersDataLoading: true });

    expect(screen.getByText('Loading ...')).toBeInTheDocument();
  });

  it('should render error screen when offers failed to load', () => {
    renderApp(AppRoute.ROOT, { hasError: true });

    expect(
      screen.getByText('Failed to load rental offers'),
    ).toBeInTheDocument();
  });

  it.each([
    [AppRoute.ROOT, 'Main screen'],
    [AppRoute.LOGIN, 'Login screen'],
    ['/offer/1', 'Offer screen'],
    ['/unknown-route', '404 Not Found'],
  ])('should render correct screen on route "%s"', (route, expectedText) => {
    renderApp(route);

    expect(screen.getByText(expectedText)).toBeInTheDocument();
  });

  it('should render favorites screen when user is authorized', () => {
    renderApp(AppRoute.FAVORITES, {
      authorizationStatus: AuthorizationStatus.AUTH,
    });

    expect(screen.getByText('Favorites screen')).toBeInTheDocument();
  });

  it('should render login screen instead of favorites when user is not authorized', () => {
    renderApp(AppRoute.FAVORITES);

    expect(screen.getByText('Login screen')).toBeInTheDocument();
    expect(screen.queryByText('Favorites screen')).not.toBeInTheDocument();
  });
});
