import { render, screen } from '@testing-library/react';
import {MemoryHistory, createMemoryHistory} from 'history';
import { withHistory, withStore } from '../../utils/mock-component';
import { AuthorizationStatus, NameSpace, AppRoute, SortingTypes } from '../../const';
import { makeFakeUser } from '../../utils/mocks';
import Header from './header';

describe('Component: PrivateRoute', () => {
  let mockHistory: MemoryHistory;

  beforeAll(() => {
    mockHistory = createMemoryHistory();
  });

  it('should render component without navigation, when user is on login page', () => {
    mockHistory.push(AppRoute.LOGIN);
    render(withHistory(<Header />, mockHistory));
    expect(screen.queryByRole('link', { name: 'Sign in' })).not.toBeInTheDocument();
  });

  it('should render component with navigation, when user is on other pages', () => {
    mockHistory.push(AppRoute.ROOT);
    const user = makeFakeUser();
    const { withStoreComponent } = withStore(<Header />, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.AUTH,
        user,
      },
      [NameSpace.APP]: {
        city: 'Paris',
        sortingType: SortingTypes.POPULAR,
      },
      [NameSpace.DATA]: {
        offers: [],
        favoritesOffers: [],
        isOffersDataLoading: false,
        hasError: false,
      },
    });
    const preparedComponent = withHistory(withStoreComponent, mockHistory);
    render(preparedComponent);
    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });

});
