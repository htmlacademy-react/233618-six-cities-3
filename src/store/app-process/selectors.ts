import { NameSpace } from '../../const';
import type { State } from '../../types/state';
import type { CityName } from '../../types/offers';
import type { SortingType } from '../../types/sorting';

const getCity = (state: Pick<State, NameSpace.APP>): CityName =>
  state[NameSpace.APP].city;
const getSortingType = (state: Pick<State, NameSpace.APP>): SortingType =>
  state[NameSpace.APP].sortingType;

export { getCity, getSortingType };
