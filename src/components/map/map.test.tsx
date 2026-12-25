import { render } from '@testing-library/react';
import { makeFakeOffer } from '../../utils/mocks';
import { SRC_MARKER_CURRENT, SRC_MARKER_DEFAULT } from '../../const';
import Map from './map';

const mockOffers = [
  { ...makeFakeOffer(), id: '1' },
  { ...makeFakeOffer(), id: '2' },
];

const getMarkerSources = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('.leaflet-marker-icon')).map((marker) =>
    marker.getAttribute('src'),
  );

describe('Component: Map', () => {
  it('should render map with a marker for each offer', () => {
    const { container } = render(
      <Map city={mockOffers[0].city} offers={mockOffers} selectedOffer={{}} />,
    );

    expect(container.querySelector('.leaflet-container')).toBeInTheDocument();
    expect(getMarkerSources(container)).toEqual([
      SRC_MARKER_DEFAULT,
      SRC_MARKER_DEFAULT,
    ]);
  });

  it('should render active marker for the selected offer', () => {
    const { container } = render(
      <Map
        city={mockOffers[0].city}
        offers={mockOffers}
        selectedOffer={mockOffers[1]}
      />,
    );

    expect(getMarkerSources(container)).toEqual([
      SRC_MARKER_DEFAULT,
      SRC_MARKER_CURRENT,
    ]);
  });
});
