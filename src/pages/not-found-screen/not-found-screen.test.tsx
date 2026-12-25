import { render, screen } from '@testing-library/react';
import { withHistory } from '../../utils/mock-component';
import NotFoundScreen from './not-found-screen';

describe('Component: NotFoundScreen', () => {
  it('Should render correct', () => {
    const expectedHeaderText = '404 Not Found';
    const expectedLinkText = 'Back to main screen';
    const preparedComponent = withHistory(<NotFoundScreen />);

    render(preparedComponent);

    expect(screen.getByText(expectedHeaderText)).toBeInTheDocument();
    expect(screen.getByText(expectedLinkText)).toBeInTheDocument();
  });
});
