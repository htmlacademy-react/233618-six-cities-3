import { useState, useCallback, useMemo, memo } from 'react';
import { SortingTypes } from '../../const';
import { useAppSelector, useAppDispatch } from '../../hooks';
import { setSortingType } from '../../store/app-process/app-process';
import { getSortingType } from '../../store/app-process/selectors';
import type { SortingType } from '../../types/sorting';
import cn from 'classnames';

function PlacesSortingComponent() {
  const [isActive, setIsActive] = useState(false);
  const activeOption = useAppSelector(getSortingType);
  const sortingTypes = Object.values(SortingTypes);

  const dispatch = useAppDispatch();

  const onSortByClick = useCallback(() => setIsActive(!isActive), [isActive]);
  const handleOptionClick = useCallback(
    (sortingType: SortingType) => () => {
      dispatch(setSortingType(sortingType));
      setIsActive(!isActive);
    },
    [dispatch, isActive],
  );

  const optionsListClassName = useMemo(() => {
    const className = cn('places__options', 'places__options--custom', {
      'places__options--opened': isActive,
    });
    return className;
  }, [isActive]);

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by </span>
      <span
        onClick={onSortByClick}
        className="places__sorting-type"
        tabIndex={0}
      >
        {activeOption}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className={optionsListClassName}>
        {sortingTypes.map((type) => (
          <li
            key={type}
            onClick={handleOptionClick(type)}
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

const PlacesSorting = memo(PlacesSortingComponent);

export default PlacesSorting;
