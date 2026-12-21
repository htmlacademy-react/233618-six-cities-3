import { setCity, setSortingType, appProcess } from './app-process';
import { CITIES, SortingTypes } from '../../const';

describe('AppProcess slice', () => {
  const emptyAction = { type: '' };
  const initialState = {
    city: CITIES[0],
    sortingType: SortingTypes.POPULAR,
  };
  it('should return initial state with empty action', () => {
    const result = appProcess.reducer(initialState, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const result = appProcess.reducer(undefined, emptyAction);

    expect(result).toEqual(initialState);
  });

  it('should set city with setCity action', () => {
    const city = 'Amsterdam';

    const result = appProcess.reducer(initialState, setCity(city));

    expect(result.city).toBe(city);
  });

  it('should set sorting type with setSortingType action', () => {
    const sortingType = SortingTypes.PRICE_DOWN;

    const result = appProcess.reducer(
      initialState,
      setSortingType(sortingType),
    );

    expect(result.sortingType).toBe(sortingType);
  });
});
