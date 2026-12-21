import { NameSpace } from '../../const';
import { getCity, getSortingType } from './selectors';
import type { AppProcess } from '../../types/state';

describe('AppProcess selectors', () => {
  const state = {
    [NameSpace.APP]: {
      city: 'Paris',
      sortingType: 'Popular',
    } as AppProcess,
  };

  it('should return city from state', () => {
    const { city } = state[NameSpace.APP];
    const result = getCity(state);
    expect(result).toBe(city);
  });

  it('should return sorting type from state', () => {
    const { sortingType } = state[NameSpace.APP];
    const result = getSortingType(state);
    expect(result).toBe(sortingType);
  });
});
