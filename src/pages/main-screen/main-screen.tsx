import { useMemo, memo } from 'react';
import CityTabsList from '../../components/city-tabs-list/city-tabs-list';
import CitiesPlacesSection from '../../components/cities-places-section/cities-places-section';
import CitiesNoPlacesSection from '../../components/cities-no-places-section/cities-no-places-section';
import type { Offer } from '../../types/offers';
import { useAppSelector } from '../../hooks';
import { getCity } from '../../store/app-process/selectors';
import cn from 'classnames';

type MainScreenProprs = {
  offers: Offer[];
};

function MainScreenComponent({ offers }: MainScreenProprs) {
  const currentCity = useAppSelector(getCity);
  const currentCityOffers = offers.filter(
    (offer) => offer.city.name === currentCity,
  );

  const classNames = useMemo(() => {
    const containerClass = cn('cities__places-container', 'container', {
      'cities__places-container--empty': !currentCityOffers.length,
    });
    const mainClass = cn('page__main page__main--index', {
      'page__main--index-empty': !offers.length,
    });

    return { containerClass, mainClass };
  }, [offers.length, currentCityOffers.length]);

  return (
    <main className={classNames.mainClass}>
      <h1 className="visually-hidden">Cities</h1>
      <CityTabsList />
      <div className="cities">
        <div className={classNames.containerClass}>
          {currentCityOffers.length ? (
            <CitiesPlacesSection
              offers={currentCityOffers}
              city={currentCity}
            />
          ) : (
            <CitiesNoPlacesSection city={currentCity} />
          )}
        </div>
      </div>
    </main>
  );
}

const MainScreen = memo(MainScreenComponent);

export default MainScreen;
