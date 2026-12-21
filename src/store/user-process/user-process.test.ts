import { AuthorizationStatus } from '../../const';
import { checkAuthAction, loginAction, logoutAction } from '../api-actions';
import { userProcess } from './user-process';
import { makeFakeUser } from '../../utils/mocks';
import type { UserProcess } from '../../types/state';

describe('UserProcess Slice', () => {
  const emptyAction = { type: '' };
  const user = makeFakeUser();
  let state: UserProcess;

  beforeEach(() => {
    state = {
      authorizationStatus: AuthorizationStatus.UNKNOWN,
      user: null,
    };
  });

  it('should return initial state with empty action', () => {
    const result = userProcess.reducer(state, emptyAction);

    expect(result).toEqual(state);
  });

  it('should return default initial state with empty action and undefined state', () => {
    const result = userProcess.reducer(undefined, emptyAction);

    expect(result).toEqual(state);
  });

  it('should set "Auth" and user to state with "checkAuthAction.fulfilled" action', () => {
    const expectedState = {
      authorizationStatus: AuthorizationStatus.AUTH,
      user: user,
    };

    const result = userProcess.reducer(
      state,
      checkAuthAction.fulfilled(user, '', undefined),
    );

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" with "checkAuthAction.rejected" action', () => {
    const expectedState = {
      authorizationStatus: AuthorizationStatus.NO_AUTH,
      user: null,
    };

    const result = userProcess.reducer(state, checkAuthAction.rejected);

    expect(result).toEqual(expectedState);
  });

  it('should set "Auth" and user to state with "loginAction.fulfilled" action', () => {
    const expectedState = {
      authorizationStatus: AuthorizationStatus.AUTH,
      user: user,
    };

    const result = userProcess.reducer(
      state,
      loginAction.fulfilled(user, '', {
        login: user.name,
        password: 'password',
      }),
    );

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" with "loginAction.rejected" action', () => {
    const expectedState = {
      authorizationStatus: AuthorizationStatus.NO_AUTH,
      user: null,
    };

    const result = userProcess.reducer(state, loginAction.rejected);

    expect(result).toEqual(expectedState);
  });

  it('should set "NoAuth" and user to null with "logoutAction.fulfilled" action', () => {
    state.authorizationStatus = AuthorizationStatus.AUTH;
    state.user = user;

    const expectedState = {
      authorizationStatus: AuthorizationStatus.NO_AUTH,
      user: null,
    };

    const result = userProcess.reducer(state, logoutAction.fulfilled);

    expect(result).toEqual(expectedState);
  });
});
