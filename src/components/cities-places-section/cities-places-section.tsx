import type { Offer } from '../../types/offers';
import PlacesSorting from '../places-sorting/places-sorting';
import PlacesList from '../places-list/places-list';
import Map from '../map/map';
import { Sorting } from '../../utils/sorting';
import { useAppSelector } from '../../hooks';
import { useState, useCallback, memo } from 'react';
import { getSortingType } from '../../store/app-process/selectors';

type CitiesPlacesSectionProps = {
  offers: Offer[];
  city: string;
};

function CitiesPlacesSectionComponent({
  offers,
  city,
}: CitiesPlacesSectionProps) {
  const [selectedOffer, setSelectedOffer] = useState({});
  const sortingType = useAppSelector(getSortingType);
  const sortedOffers = Sorting[sortingType]([...offers]);
  const offersCount = offers.length;

  const onOfferHover = useCallback(
    (offer: Offer) => setSelectedOffer(offer),
    [],
  );

  const onOfferMouseLeave = useCallback(() => setSelectedOffer({}), []);

  return (
    <>
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">
          {offersCount} place{offersCount > 1 ? 's' : ''} to stay in {city}
        </b>
        <PlacesSorting />
        <PlacesList
          offers={sortedOffers}
          onOfferHover={onOfferHover}
          onOfferMouseLeave={onOfferMouseLeave}
          isNearPlacesList={false}
        />
      </section>
      <div className="cities__right-section">
        <section className="cities__map map">
          <Map
            city={offers[0].city}
            offers={offers}
            selectedOffer={selectedOffer}
          />
        </section>
      </div>
    </>
  );
}

const CitiesPlacesSection = memo(CitiesPlacesSectionComponent);

export default CitiesPlacesSection;
