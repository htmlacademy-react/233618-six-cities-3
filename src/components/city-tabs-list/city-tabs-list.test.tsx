import { render, screen } from '@testing-library/react';
import { withHistory, withStore } from '../../utils/mock-component';
import { CITIES, NameSpace, SortingTypes } from '../../const';
import CityTabsList from './city-tabs-list';

describe('Component: CityTabsList', () => {
  it('should render all cities and mark the current one as active', () => {
    const currentCity = CITIES[2];
    const { withStoreComponent } = withStore(<CityTabsList />, {
      [NameSpace.APP]: {
        city: currentCity,
        sortingType: SortingTypes.POPULAR,
      },
    });

    render(withHistory(withStoreComponent));

    expect(screen.getAllByRole('link')).toHaveLength(CITIES.length);
    CITIES.forEach((city) => {
      const link = screen.getByRole('link', { name: city });

      expect(link.classList.contains('tabs__item--active')).toBe(
        city === currentCity,
      );
    });
  });
});
