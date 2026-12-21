import { memo } from 'react';

type CitiesNoPlacesSectionProps = {
  city: string;
};

function CitiesNoPlacesSectionComponent({ city }: CitiesNoPlacesSectionProps) {
  return (
    <>
      <section className="cities__no-places">
        <div className="cities__status-wrapper tabs__content">
          <b className="cities__status">No places to stay available</b>
          <p className="cities__status-description">
            We could not find any property available at the moment in {city}
          </p>
        </div>
      </section>
      <div className="cities__right-section">
        <section className="cities__map map"></section>
      </div>
    </>
  );
}

const CitiesNoPlacesSection = memo(CitiesNoPlacesSectionComponent);

export default CitiesNoPlacesSection;
