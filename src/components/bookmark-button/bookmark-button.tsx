import { useCallback, memo } from 'react';
import { useAppDispatch } from '../../hooks';
import { toggleOfferIsFavoriteAction } from '../../store/api-actions';
import cn from 'classnames';
import type { Offer, FullOffer } from '../../types/offers';

type BookmarkButtonProps = {
  offer: Offer | FullOffer;
  isFavorite: boolean;
  classNamePrefix: string;
  iconWidth: string;
  iconHeight: string;
};

function BookmarkButtonComponent({
  offer,
  isFavorite,
  classNamePrefix,
  iconWidth,
  iconHeight,
}: BookmarkButtonProps) {
  const dispatch = useAppDispatch();
  const className = `${classNamePrefix}__bookmark-button`;
  const classNameActive = `${classNamePrefix}__bookmark-button--active`;

  const bookmarkButtonClickHandler = useCallback(() => {
    dispatch(toggleOfferIsFavoriteAction(offer));
  }, [dispatch, offer]);

  return (
    <button
      onClick={bookmarkButtonClickHandler}
      className={cn({ [classNameActive]: isFavorite }, className, 'button')}
      type="button"
    >
      <svg
        className={`${classNamePrefix}__bookmark-icon`}
        width={iconWidth}
        height={iconHeight}
      >
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">
        {isFavorite ? 'In bookmarks' : 'To bookmarks'}
      </span>
    </button>
  );
}

const BookmarkButton = memo(BookmarkButtonComponent);

export default BookmarkButton;
