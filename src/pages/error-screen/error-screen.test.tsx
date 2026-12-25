import { render, screen } from '@testing-library/react';
import ErrorScreen from './error-screen';
import { withHistory, withStore } from '../../utils/mock-component';

describe('Component: Loading screen', () => {
  it('should render correct', () => {
    const expectedText = /Try again/i;
    const { withStoreComponent } = withStore(<ErrorScreen />);
    const preparedComponent = withHistory(withStoreComponent);

    render(preparedComponent);

    expect(screen.getByText(expectedText)).toBeInTheDocument();
  });
});
