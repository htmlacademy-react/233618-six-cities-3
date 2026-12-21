import { memo } from 'react';
import BookmarkButton from '../bookmark-button/bookmark-button';
import type { Offer } from '../../types/offers';
import { Link } from 'react-router-dom';
import { calcRatingPercent } from '../../utils/common';
import cn from 'classnames';

type PlaceCardProps = {
  offer: Offer;
  onMouseEnter?: (offer: Offer) => void;
  classNamePrefix: 'near-places' | 'cities' | 'favorites';
};

function PlaceCardComponent({
  offer,
  onMouseEnter,
  classNamePrefix,
}: PlaceCardProps) {
  const {
    id,
    previewImage,
    title,
    price,
    type,
    isFavorite,
    isPremium,
    rating,
  } = offer;
  const ratingPercent = calcRatingPercent(rating);
  const isFavoriteCard = classNamePrefix === 'favorites';

  const mouseEnterHandler = () => {
    if (onMouseEnter) {
      onMouseEnter(offer);
    }
  };

  return (
    <article
      onMouseEnter={mouseEnterHandler}
      className={`${classNamePrefix}__card place-card`}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div
        className={`${classNamePrefix}__image-wrapper place-card__image-wrapper`}
      >
        <Link to={`/offer/${id}`}>
          <img
            className="place-card__image"
            src={previewImage}
            width={isFavoriteCard ? '150' : '260'}
            height={isFavoriteCard ? '110' : '200'}
            alt={title}
          />
        </Link>
      </div>
      <div
        className={cn('place-card__info', {
          'favorites__card-info': isFavoriteCard,
        })}
      >
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <BookmarkButton
            offer={offer}
            isFavorite={isFavorite}
            classNamePrefix={'place-card'}
            iconWidth="18"
            iconHeight="19"
          />
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${ratingPercent}%` }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={`/offer/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}

const PlaceCard = memo(PlaceCardComponent);

export default PlaceCard;
