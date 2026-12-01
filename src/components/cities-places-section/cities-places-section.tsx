import type { Offer } from '../../types/offers';
import PlacesSorting from '../places-sorting/places-sorting';
import PlacesList from '../places-list/places-list';
import Map from '../map/map';
import { Sorting } from '../../utils/sorting';
import { useAppSelector } from '../../hooks';

type CitiesPlacesSectionProps = {
  offers: Offer[];
  city: string;
  onOfferHover: (offer: Offer) => void;
  selectedOffer: Offer | Record<string, never>;
};

function CitiesPlacesSection({
  offers,
  city,
  onOfferHover,
  selectedOffer,
}: CitiesPlacesSectionProps) {
  const sortingType = useAppSelector((state) => state.sortingType);
  const sortedOffers = Sorting[sortingType]([...offers]);

  return (
    <>
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">
          {offers.length} places to stay in {city}
        </b>
        <PlacesSorting />
        <PlacesList
          offers={sortedOffers}
          onOfferHover={onOfferHover}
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

export default CitiesPlacesSection;
