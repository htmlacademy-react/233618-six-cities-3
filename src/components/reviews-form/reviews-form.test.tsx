import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { withHistory, withStore } from '../../utils/mock-component';
import { AuthorizationStatus, NameSpace } from '../../const';
import ReviewsForm from './reviews-form';

function renderForm(authorizationStatus: AuthorizationStatus) {
  const { withStoreComponent } = withStore(
    <ReviewsForm newReviewHandler={vi.fn()} />,
    {
      [NameSpace.USER]: { authorizationStatus, user: null },
    },
  );

  return render(withHistory(withStoreComponent));
}

describe('Component: ReviewsForm', () => {
  it('should render correctly when user is authorized', () => {
    renderForm(AuthorizationStatus.AUTH);

    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.getAllByRole('radio')).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('should render nothing when user is not authorized', () => {
    const { container } = renderForm(AuthorizationStatus.NO_AUTH);

    expect(container).toBeEmptyDOMElement();
  });
});
