import { render, screen } from '@testing-library/react';
import { createMemoryHistory } from 'history';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AppRoute, AuthorizationStatus, NameSpace } from '../../const';
import type { Offer } from '../../types/offers';
import MainLayout from './main-layout';

function renderLayout(route: AppRoute, favoritesOffers: Offer[] = []) {
  const history = createMemoryHistory();
  history.push(route);
  const { withStoreComponent } = withStore(
    <MainLayout>
      <p>Page content</p>
    </MainLayout>,
    {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
      [NameSpace.DATA]: {
        offers: [],
        favoritesOffers,
        isOffersDataLoading: false,
        hasError: false,
      },
    },
  );

  return render(withHistory(withStoreComponent, history));
}

describe('Component: MainLayout', () => {
  it('should render header and children', () => {
    renderLayout(AppRoute.ROOT);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByText('Page content')).toBeInTheDocument();
  });

  it.each([
    [AppRoute.ROOT, 'page page--gray page--main'],
    [AppRoute.LOGIN, 'page page--gray page--login'],
    [AppRoute.FAVORITES, 'page page--favorites-empty'],
  ])('should have correct class on route "%s"', (route, expectedClassName) => {
    const { container } = renderLayout(route);

    expect(container.firstChild).toHaveClass(expectedClassName, {
      exact: true,
    });
  });

  it('should not have empty favorites class when there are favorites', () => {
    const { container } = renderLayout(AppRoute.FAVORITES, [makeFakeOffer()]);

    expect(container.firstChild).toHaveClass('page', { exact: true });
  });
});
