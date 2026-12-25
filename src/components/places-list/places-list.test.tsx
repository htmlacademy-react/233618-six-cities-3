import { render, screen } from '@testing-library/react';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace } from '../../const';
import PlacesList from './places-list';

const mockOffers = [
  { ...makeFakeOffer(), id: '1' },
  { ...makeFakeOffer(), id: '2' },
];

describe('Component: PlacesList', () => {
  it.each([
    [false, 'places__list cities__places-list tabs__content', 'cities__card'],
    [true, 'places__list near-places__list', 'near-places__card'],
  ])(
    'should render correctly when isNearPlacesList is %s',
    (isNearPlacesList, listClassName, cardClassName) => {
      const { withStoreComponent } = withStore(
        <PlacesList
          offers={mockOffers}
          isNearPlacesList={isNearPlacesList}
        />,
        {
          [NameSpace.USER]: {
            authorizationStatus: AuthorizationStatus.NO_AUTH,
            user: null,
          },
        },
      );

      const { container } = render(withHistory(withStoreComponent));

      const cards = screen.getAllByRole('article');

      expect(container.firstChild).toHaveClass(listClassName, { exact: true });
      expect(cards).toHaveLength(mockOffers.length);
      cards.forEach((card) => expect(card).toHaveClass(cardClassName));
    },
  );
});
