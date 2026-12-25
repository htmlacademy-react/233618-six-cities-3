import { render, screen } from '@testing-library/react';
import { makeFakeReview } from '../../utils/mocks';
import ReviewsItem from './reviews-item';

describe('Component: ReviewsItem', () => {
  it('should render correctly', () => {
    const review = makeFakeReview();

    render(<ReviewsItem review={review} />);

    expect(screen.getByText(review.user.name)).toBeInTheDocument();
    expect(screen.getByText(review.comment)).toBeInTheDocument();
    expect(screen.getByAltText('Reviews avatar')).toHaveAttribute(
      'src',
      review.user.avatarUrl,
    );
    expect(screen.getByText('May 2024')).toHaveAttribute(
      'datetime',
      '2024-05-15',
    );
    expect(screen.getByText('Rating').previousElementSibling).toHaveStyle({
      width: '80%',
    });
  });
});
