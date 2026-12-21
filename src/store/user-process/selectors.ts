import { NameSpace, AuthorizationStatus } from '../../const';
import type { State } from '../../types/state';
import type { UserData } from '../../types/user';

const getAuthorizationStatus = (
  state: Pick<State, NameSpace.USER>,
): AuthorizationStatus => state[NameSpace.USER].authorizationStatus;

const getAuthCheckedStatus = (state: Pick<State, NameSpace.USER>): boolean =>
  state[NameSpace.USER].authorizationStatus !== AuthorizationStatus.UNKNOWN;

const getUser = (state: Pick<State, NameSpace.USER>): UserData | null =>
  state[NameSpace.USER].user;

export { getAuthorizationStatus, getAuthCheckedStatus, getUser };
