import { render, screen } from '@testing-library/react';
import { withHistory } from '../../utils/mock-component';
import Logo from './logo';

describe('Component: Logo', () => {
  it('should render correctly', () => {
    const logoContainerTetsId = 'logo-container';
    const logoImagetetsId = 'logo-image';
    const preparedComponent = withHistory(<Logo />);

    render(preparedComponent);
    const logoContainer = screen.getByTestId(logoContainerTetsId);
    const logoImage = screen.getByTestId(logoImagetetsId);

    expect(logoContainer).toBeInTheDocument();
    expect(logoImage).toBeInTheDocument();
  });
});
