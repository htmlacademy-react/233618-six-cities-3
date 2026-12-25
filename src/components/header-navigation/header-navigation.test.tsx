import { render, screen } from '@testing-library/react';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer, makeFakeUser } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace } from '../../const';
import HeaderNavigation from './header-navigation';

describe('Component: HeaderNavigation', () => {
  it('should render correctly when user is authorized', () => {
    const user = makeFakeUser();
    const favoritesOffers = [makeFakeOffer()];
    const { withStoreComponent } = withStore(<HeaderNavigation />, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.AUTH,
        user,
      },
      [NameSpace.DATA]: {
        offers: [],
        favoritesOffers,
        isOffersDataLoading: false,
        hasError: false,
      },
    });

    render(withHistory(withStoreComponent));

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText(favoritesOffers.length)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.queryByText('Sign in')).not.toBeInTheDocument();
  });

  it('should render correctly when user is not authorized', () => {
    const { withStoreComponent } = withStore(<HeaderNavigation />, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
      [NameSpace.DATA]: {
        offers: [],
        favoritesOffers: [],
        isOffersDataLoading: false,
        hasError: false,
      },
    });

    render(withHistory(withStoreComponent));

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.queryByText('Sign out')).not.toBeInTheDocument();
  });
});
