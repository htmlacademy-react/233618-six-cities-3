import { render, screen } from '@testing-library/react';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace } from '../../const';
import type { Offer } from '../../types/offers';
import PlaceCard from './place-card';

function renderCard(offer: Offer) {
  const { withStoreComponent } = withStore(
    <PlaceCard offer={offer} classNamePrefix="cities" />,
    {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
    },
  );

  render(withHistory(withStoreComponent));
}

describe('Component: PlaceCard', () => {
  it('should render correctly', () => {
    const offer = makeFakeOffer();

    renderCard(offer);

    expect(screen.getByRole('article')).toHaveClass('cities__card');
    expect(screen.getByRole('heading').textContent).toBe(offer.title);
    expect(screen.getByRole('img')).toHaveAttribute('src', offer.previewImage);
    expect(screen.getByText(`€${offer.price}`)).toBeInTheDocument();
    expect(screen.getByText(offer.type)).toBeInTheDocument();
    screen.getAllByRole('link').forEach((link) => {
      expect(link).toHaveAttribute('href', `/offer/${offer.id}`);
    });
    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it('should render premium mark when offer is premium', () => {
    renderCard({ ...makeFakeOffer(), isPremium: true });

    expect(screen.getByText('Premium')).toBeInTheDocument();
  });
});
