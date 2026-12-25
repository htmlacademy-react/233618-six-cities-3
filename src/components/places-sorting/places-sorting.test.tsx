import { render, screen } from '@testing-library/react';
import { withStore } from '../../utils/mock-component';
import { CITIES, NameSpace, SortingTypes } from '../../const';
import PlacesSorting from './places-sorting';

describe('Component: PlacesSorting', () => {
  it('should render all options and mark the current one as active', () => {
    const currentSortingType = SortingTypes.PRICE_UP;
    const { withStoreComponent } = withStore(<PlacesSorting />, {
      [NameSpace.APP]: {
        city: CITIES[0],
        sortingType: currentSortingType,
      },
    });

    render(withStoreComponent);

    const options = screen.getAllByRole('listitem');

    expect(screen.getByText('Sort by')).toBeInTheDocument();
    expect(options.map((option) => option.textContent)).toEqual(
      Object.values(SortingTypes),
    );
    options.forEach((option) => {
      expect(option.classList.contains('places__option--active')).toBe(
        option.textContent === currentSortingType,
      );
    });
    expect(screen.getByRole('list')).not.toHaveClass('places__options--opened');
  });
});
