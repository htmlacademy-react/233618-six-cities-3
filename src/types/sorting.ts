import { SortingTypes } from '../const';

type SortingType = (typeof SortingTypes)[keyof typeof SortingTypes];

export type { SortingType };
