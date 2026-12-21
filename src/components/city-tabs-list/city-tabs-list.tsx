import { useCallback, MouseEvent, memo } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { setCity, setSortingType } from '../../store/app-process/app-process';
import { getCity } from '../../store/app-process/selectors';
import { SortingTypes } from '../../const';
import { CITIES } from '../../const';
import type { City } from '../../types/offers';
import cn from 'classnames';

function CityTabsListComponent() {
  const currentCity = useAppSelector(getCity);
  const dispatch = useAppDispatch();

  const tabClickHandler = useCallback(
    (city: City['name']) => (event: MouseEvent<HTMLElement>) => {
      event.preventDefault();
      dispatch(setCity(city));
      dispatch(setSortingType(SortingTypes.POPULAR));
    },
    [dispatch],
  );

  return (
    <div className="tabs">
      <section className="locations container">
        <ul className="locations__list tabs__list">
          {CITIES.map((city) => (
            <li className="locations__item" key={city}>
              <Link
                className={cn('locations__item-link', 'tabs__item', {
                  'tabs__item--active': city === currentCity,
                })}
                to="#"
                onClick={tabClickHandler(city)}
              >
                <span>{city}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const CityTabsList = memo(CityTabsListComponent);

export default CityTabsList;
