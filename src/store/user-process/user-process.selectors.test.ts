import { makeFakeUser } from '../../utils/mocks';
import { NameSpace, AuthorizationStatus } from '../../const';
import {
  getAuthorizationStatus,
  getAuthCheckedStatus,
  getUser,
} from './selectors';
import type { UserProcess } from '../../types/state';

describe('UserProcess selectors', () => {
  const mockUser = makeFakeUser();
  const state = {
    [NameSpace.USER]: {
      authorizationStatus: AuthorizationStatus.AUTH,
      user: mockUser,
    } as UserProcess,
  };

  it('should return authorization status from state', () => {
    const { authorizationStatus } = state[NameSpace.USER];
    const result = getAuthorizationStatus(state);
    expect(result).toBe(authorizationStatus);
  });

  it('should return "true" because auth status is "Auth"', () => {
    const result = getAuthCheckedStatus(state);
    expect(result).toBe(true);
  });

  it('should return "false" because auth status is "Unknown"', () => {
    state[NameSpace.USER].authorizationStatus = AuthorizationStatus.UNKNOWN;
    const result = getAuthCheckedStatus(state);
    expect(result).toBe(false);
  });

  it('should return user from state', () => {
    const { user } = state[NameSpace.USER];
    const result = getUser(state);
    expect(result).toEqual(user);
  });
});
