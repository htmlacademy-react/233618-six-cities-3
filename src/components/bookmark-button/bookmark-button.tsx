import { useCallback, useState, memo } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { toggleOfferIsFavoriteAction } from '../../store/api-actions';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import { AuthorizationStatus, AppRoute } from '../../const';
import { redirectToRoute } from '../../store/action';
import cn from 'classnames';
import type { Offer, FullOffer } from '../../types/offers';

type BookmarkButtonProps = {
  offer: Offer | FullOffer;
  classNamePrefix: string;
  iconWidth: string;
  iconHeight: string;
};

function BookmarkButtonComponent({
  offer,
  classNamePrefix,
  iconWidth,
  iconHeight,
}: BookmarkButtonProps) {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const [currentOffer, setCurrentOffer] = useState<Offer | FullOffer>(offer);
  const { isFavorite } = currentOffer;
  const className = `${classNamePrefix}__bookmark-button`;
  const classNameActive = `${classNamePrefix}__bookmark-button--active`;

  const bookmarkButtonClickHandler = useCallback(() => {
    if (authorizationStatus !== AuthorizationStatus.AUTH) {
      dispatch(redirectToRoute(AppRoute.LOGIN));

      return;
    }
    dispatch(toggleOfferIsFavoriteAction(currentOffer));
    setCurrentOffer({ ...currentOffer, isFavorite: !currentOffer.isFavorite });
  }, [dispatch, authorizationStatus, currentOffer]);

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
