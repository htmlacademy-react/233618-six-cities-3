import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace, SortingTypes } from '../../const';
import type { City, Offer } from '../../types/offers';
import type { SortingType } from '../../types/sorting';
import CitiesPlacesSection from './cities-places-section';

type MockMapProps = {
  city: City;
  offers: Offer[];
  selectedOffer: Partial<Offer>;
};

vi.mock('../map/map', () => ({
  default: ({ city, offers, selectedOffer }: MockMapProps) => (
    <div
      data-testid="map"
      data-city={city.name}
      data-offers={offers.map((offer) => offer.id).join()}
      data-selected-offer={selectedOffer.id ?? ''}
    />
  ),
}));

const mockOffers: Offer[] = [
  { ...makeFakeOffer(), id: '1', title: 'First', price: 200, rating: 1 },
  { ...makeFakeOffer(), id: '2', title: 'Second', price: 100, rating: 3 },
  { ...makeFakeOffer(), id: '3', title: 'Third', price: 300, rating: 5 },
];

function renderSection(
  offers: Offer[] = mockOffers,
  sortingType: SortingType = SortingTypes.POPULAR,
) {
  const { withStoreComponent } = withStore(
    <CitiesPlacesSection offers={offers} city="Brussels" />,
    {
      [NameSpace.APP]: { city: 'Brussels', sortingType },
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
    },
  );

  render(withHistory(withStoreComponent));
}

const getRenderedTitles = () =>
  screen
    .getAllByRole('article')
    .map((card) => within(card).getByRole('heading').textContent);

describe('Component: CitiesPlacesSection', () => {
  it('should render correctly', () => {
    renderSection();

    expect(
      screen.getByRole('heading', { name: 'Places' }),
    ).toBeInTheDocument();
    expect(screen.getByText('3 places to stay in Brussels')).toBeInTheDocument();
    expect(screen.getByText('Sort by')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(mockOffers.length);
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('should use singular form when there is only one offer', () => {
    renderSection([mockOffers[0]]);

    expect(screen.getByText('1 place to stay in Brussels')).toBeInTheDocument();
  });

  it.each([
    [SortingTypes.POPULAR, ['First', 'Second', 'Third']],
    [SortingTypes.PRICE_UP, ['Second', 'First', 'Third']],
    [SortingTypes.PRICE_DOWN, ['Third', 'First', 'Second']],
    [SortingTypes.TOP_RATED, ['Third', 'Second', 'First']],
  ])('should render offers sorted by "%s"', (sortingType, expectedTitles) => {
    renderSection(mockOffers, sortingType);

    expect(getRenderedTitles()).toEqual(expectedTitles);
  });

  it('should not mutate offers when sorting them', () => {
    const offers = [...mockOffers];

    renderSection(offers, SortingTypes.PRICE_UP);

    expect(offers).toEqual(mockOffers);
  });

  it('should pass city and offers in original order to the map', () => {
    renderSection(mockOffers, SortingTypes.PRICE_UP);

    const map = screen.getByTestId('map');

    expect(map).toHaveAttribute('data-city', mockOffers[0].city.name);
    expect(map).toHaveAttribute('data-offers', '1,2,3');
    expect(map).toHaveAttribute('data-selected-offer', '');
  });

  it('should select hovered offer on the map and reset it on mouse leave', async () => {
    renderSection();
    const [firstCard, secondCard] = screen.getAllByRole('article');
    const map = screen.getByTestId('map');

    await userEvent.hover(firstCard);
    expect(map).toHaveAttribute('data-selected-offer', '1');

    await userEvent.hover(secondCard);
    expect(map).toHaveAttribute('data-selected-offer', '2');

    await userEvent.unhover(secondCard);
    expect(map).toHaveAttribute('data-selected-offer', '');
  });
});
