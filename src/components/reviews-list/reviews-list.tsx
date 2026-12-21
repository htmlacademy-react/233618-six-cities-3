import { useState, useEffect, useCallback, memo } from 'react';
import type { Review } from '../../types/reviews';
import { api } from '../../store';
import { ApiRoute } from '../../const';
import ReviewsForm from '../reviews-form/reviews-form';
import ReviewsItem from '../reviews-item/reviews-item';

type ReviewsListProps = {
  offerId: string | undefined;
};

function ReviewsListComponent({ offerId }: ReviewsListProps) {
  const [reviews, setReviews] = useState<Review[]>([]);

  const fetchReviews = useCallback(async () => {
    const { data } = await api.get<Review[]>(`${ApiRoute.COMMENTS}/${offerId}`);
    setReviews(data);
  }, [offerId]);

  useEffect(() => {
    if (offerId) {
      fetchReviews();
    }
  }, [offerId, fetchReviews]);

  return (
    <section className="offer__reviews reviews">
      <h2 className="reviews__title">
        Reviews &middot;{' '}
        <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <ReviewsItem key={review.id} review={review} />
        ))}
      </ul>
      <ReviewsForm newReviewHandler={fetchReviews} />
    </section>
  );
}

const ReviewsList = memo(ReviewsListComponent);

export default ReviewsList;
