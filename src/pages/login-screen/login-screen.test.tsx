import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { withHistory, withStore } from '../../utils/mock-component';
import LoginScreen from './login-screen';
import { AuthorizationStatus, NameSpace } from '../../const';

describe('Component: LoginScreen', () => {
  const { withStoreComponent } = withStore(<LoginScreen />, {
    [NameSpace.USER]: {
      authorizationStatus: AuthorizationStatus.NO_AUTH,
      user: null
    },
  });
  const preparedComponent = withHistory(withStoreComponent);

  it('should render correctly', () => {
    const signInText = 'Sign in';
    const loginText = 'E-mail';
    const passwordText = 'Password';

    render(preparedComponent);

    expect(screen.getByRole('heading', { name: signInText })).toBeInTheDocument();
    expect(screen.getByText(loginText)).toBeInTheDocument();
    expect(screen.getByText(passwordText)).toBeInTheDocument();
  });

  it('should render correctly when user enters login and password', async () => {
    const loginElementTestId = 'login-input';
    const passwordElementTestId = 'password-input';
    const loginText = 'test@test.com';
    const passwordText = '123456qwerty';

    render(preparedComponent);

    await userEvent.type(screen.getByTestId(loginElementTestId), loginText);
    await userEvent.type(screen.getByTestId(passwordElementTestId), passwordText);

    expect(screen.getByDisplayValue(loginText)).toBeInTheDocument();
    expect(screen.getByDisplayValue(passwordText)).toBeInTheDocument();
  });
});
