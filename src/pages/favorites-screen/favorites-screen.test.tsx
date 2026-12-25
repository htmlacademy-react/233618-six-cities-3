import { render, screen } from '@testing-library/react';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace } from '../../const';
import type { Offer } from '../../types/offers';
import FavoritesScreen from './favorites-screen';

function renderScreen(favoritesOffers: Offer[]) {
  const { withStoreComponent } = withStore(<FavoritesScreen />, {
    [NameSpace.USER]: {
      authorizationStatus: AuthorizationStatus.AUTH,
      user: null,
    },
    [NameSpace.DATA]: {
      offers: [],
      favoritesOffers,
      isOffersDataLoading: false,
      hasError: false,
    },
  });

  render(withHistory(withStoreComponent));
}

describe('Component: FavoritesScreen', () => {
  it('should render favorite offers grouped by city', () => {
    const offer = { ...makeFakeOffer(), isFavorite: true };

    renderScreen([
      { ...offer, id: '1' },
      { ...offer, id: '2' },
      { ...offer, id: '3', city: { ...offer.city, name: 'Paris' } },
    ]);

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    expect(screen.getByText('Brussels')).toBeInTheDocument();
    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('should render empty state when there are no favorite offers', () => {
    renderScreen([]);

    expect(screen.getByText('Favorites (empty)')).toBeInTheDocument();
    expect(screen.getByText('Nothing yet saved.')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
