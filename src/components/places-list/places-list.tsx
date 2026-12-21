import PlaceCard from '../place-card/place-card';
import { useCallback, useMemo, memo } from 'react';
import type { Offer } from '../../types/offers';
import cn from 'classnames';

type PlacesListProps = {
  offers: Offer[];
  onOfferHover?: (offer: Offer) => void;
  onOfferMouseLeave?: () => void;
  isNearPlacesList: boolean;
};

function PlacesListComponent({
  offers,
  onOfferHover,
  onOfferMouseLeave,
  isNearPlacesList,
}: PlacesListProps) {
  const mouseEnterHandler = useCallback(
    (offer: Offer) => {
      if (isNearPlacesList || !onOfferHover) {
        return;
      }

      onOfferHover(offer);
    },
    [isNearPlacesList, onOfferHover],
  );

  const prefix = isNearPlacesList ? 'near-places' : 'cities';
  const conteinerClassName = useMemo(() => {
    const className = cn(
      'places__list',
      { 'near-places__list': isNearPlacesList },
      { 'cities__places-list tabs__content': !isNearPlacesList },
    );

    return className;
  }, [isNearPlacesList]);

  return (
    <div className={conteinerClassName}>
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          onMouseEnter={mouseEnterHandler}
          onMouseleave={onOfferMouseLeave}
          classNamePrefix={prefix}
        />
      ))}
    </div>
  );
}

const PlacesList = memo(PlacesListComponent);

export default PlacesList;
