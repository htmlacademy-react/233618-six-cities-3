import { useState } from 'react';
import { SortingTypes } from '../../const';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { setSortingType } from '../../store/action';
import type { SortingType } from '../../types/sorting';
import cn from 'classnames';

function PlacesSorting() {
  const [isActive, setIsActive] = useState(false);
  const activeOption = useAppSelector((state) => state.sortingType);
  const sortingTypes = Object.values(SortingTypes);

  const dispatch = useAppDispatch();
  const handleOptionClick = (sortingType: SortingType) => {
    dispatch(setSortingType(sortingType));
    setIsActive(!isActive);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by </span>
      <span
        onClick={() => setIsActive(!isActive)}
        className="places__sorting-type"
        tabIndex={0}
      >
        {activeOption}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={cn('places__options', 'places__options--custom', {
          'places__options--opened': isActive,
        })}
      >
        {sortingTypes.map((type) => (
          <li
            key={type}
            onClick={() => handleOptionClick(type)}
            className={cn('places__option', {
              'places__option--active': type === activeOption,
            })}
            tabIndex={0}
          >
            {type}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default PlacesSorting;
