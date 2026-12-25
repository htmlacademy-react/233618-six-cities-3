import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace, SortingTypes } from '../../const';
import type { CityName } from '../../types/offers';
import MainScreen from './main-screen';

vi.mock('../../components/map/map', () => ({
  default: () => <div data-testid="map" />,
}));

function renderScreen(city: CityName) {
  const { withStoreComponent } = withStore(
    <MainScreen offers={[makeFakeOffer()]} />,
    {
      [NameSpace.APP]: { city, sortingType: SortingTypes.POPULAR },
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
    },
  );

  render(withHistory(withStoreComponent));
}

describe('Component: MainScreen', () => {
  it('should render offers of the current city', () => {
    renderScreen('Brussels');

    expect(screen.getByRole('heading', { name: 'Cities' })).toBeInTheDocument();
    expect(screen.getByText('1 place to stay in Brussels')).toBeInTheDocument();
    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('should render empty section when current city has no offers', () => {
    renderScreen('Paris');

    expect(
      screen.getByText('No places to stay available'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
    expect(screen.queryByTestId('map')).not.toBeInTheDocument();
  });
});
