import { render, screen } from '@testing-library/react';
import CitiesNoPlacesSection from './cities-no-places-section';
import { CITIES } from '../../const';

describe('Component: CitiesNoPlacesSection', () => {
  it('should render correctly', () => {
    const city = CITIES[0];
    const firstExpectedText = 'No places to stay available';
    const secondExpectedText = `We could not find any property available at the moment in ${city}`;

    render(<CitiesNoPlacesSection city={city} />);

    expect(screen.getByText(firstExpectedText)).toBeInTheDocument();
    expect(screen.getByText(secondExpectedText)).toBeInTheDocument();
  });
});
