import { useState, useCallback, ChangeEvent, Fragment, memo } from 'react';
import { useParams } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { api } from '../../store';
import { ApiRoute } from '../../const';
import { AuthorizationStatus } from '../../const';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import type { FormEvent } from 'react';

type ReviewsFormProprs = {
  newReviewHandler: () => Promise<void>;
};

const initialRatings = [
  { title: 'perfect', value: 5, checked: false },
  { title: 'good', value: 4, checked: false },
  { title: 'not bad', value: 3, checked: false },
  { title: 'badly', value: 2, checked: false },
  { title: 'terribly', value: 1, checked: false },
];

function ReviewsFormComponent({ newReviewHandler }: ReviewsFormProprs) {
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  const [userRatings, setUserRatings] = useState(initialRatings);
  const [userReview, setUserReview] = useState('');
  const { id } = useParams();

  const handleRatingChange = useCallback(
    (value: number) => () => {
      const newUserRatings = userRatings.map((rating) => ({
        ...rating,
        checked: rating.value === value,
      }));

      setUserRatings(newUserRatings);
    },
    [userRatings],
  );

  if (authorizationStatus !== AuthorizationStatus.AUTH) {
    return;
  }

  const isSubmitEnabled =
    userRatings.some((rating) => rating.checked) &&
    userReview.length >= 50 &&
    userReview.length <= 200;

  const handleReviewChange = (
    target: ChangeEvent<HTMLTextAreaElement>['target'],
  ) => setUserReview(target.value);

  const sendComment = async (comment: string, rating: number) => {
    await api.post(`${ApiRoute.COMMENTS}/${id}`, { comment, rating });
  };

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();

    const rating = userRatings.find((r) => r.checked);

    if (userReview.length && rating) {
      sendComment(userReview, rating.value);
      setUserRatings(initialRatings);
      setUserReview('');
      newReviewHandler();
    }
  };

  return (
    <form
      className="reviews__form form"
      action="#"
      method="post"
      onSubmit={handleSubmit}
    >
      <label className="reviews__label form__label" htmlFor="review">
        Your review
      </label>
      <div className="reviews__rating-form form__rating">
        {userRatings.map(({ value, title, checked }) => (
          <Fragment key={value}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={value}
              id={`${value}-stars`}
              type="radio"
              checked={checked}
              onChange={handleRatingChange(value)}
            />
            <label
              htmlFor={`${value}-stars`}
              className="reviews__rating-label form__rating-label"
              title={title}
            >
              <svg className="form__star-image" width="37" height="33">
                <use xlinkHref="#icon-star"></use>
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={userReview}
        onChange={({ target }) => handleReviewChange(target)}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
          with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={!isSubmitEnabled}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

const ReviewsForm = memo(ReviewsFormComponent);

export default ReviewsForm;
