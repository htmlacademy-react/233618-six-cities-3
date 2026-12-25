import { useRef, useCallback, FormEvent, memo } from 'react';
import { useAppDispatch } from '../../hooks';
import { loginAction } from '../../store/api-actions';
import { useAppSelector } from '../../hooks';
import { Navigate, Link } from 'react-router-dom';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import { AuthorizationStatus, AppRoute, CITIES } from '../../const';
import { setCity } from '../../store/app-process/app-process';
import { getRandomElement } from '../../utils/common';

const PASSWORD_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]+$/;

function LoginScreenComponent() {
  const loginRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const randomCity = getRandomElement(CITIES);

  const dispatch = useAppDispatch();

  const handleSubmit = useCallback(
    (evt: FormEvent<HTMLFormElement>) => {
      evt.preventDefault();

      if (
        loginRef.current !== null &&
        passwordRef.current !== null &&
        passwordRef.current.value.length > 1 &&
        passwordRef.current.value.match(PASSWORD_REGEX)
      ) {
        dispatch(
          loginAction({
            login: loginRef.current.value,
            password: passwordRef.current.value,
          }),
        );
      }
    },
    [dispatch],
  );

  const onRandomCityClick = useCallback(() => {
    if (randomCity) {
      dispatch(setCity(randomCity));
    }
  }, [dispatch, randomCity]);

  if (authorizationStatus === AuthorizationStatus.AUTH) {
    return <Navigate to={AppRoute.ROOT} />;
  }

  return (
    <main className="page__main page__main--login">
      <div className="page__login-container container">
        <section className="login">
          <h1 className="login__title">Sign in</h1>
          <form
            className="login__form form"
            action="#"
            method="post"
            onSubmit={handleSubmit}
          >
            <div className="login__input-wrapper form__input-wrapper">
              <label className="visually-hidden">E-mail</label>
              <input
                data-testid="login-input"
                ref={loginRef}
                className="login__input form__input"
                type="email"
                name="email"
                placeholder="Email"
                required
              />
            </div>
            <div className="login__input-wrapper form__input-wrapper">
              <label className="visually-hidden">Password</label>
              <input
                data-testid="password-input"
                ref={passwordRef}
                className="login__input form__input"
                type="password"
                name="password"
                placeholder="Password"
                required
              />
            </div>
            <button className="login__submit form__submit button" type="submit">
              Sign in
            </button>
          </form>
        </section>
        <section className="locations locations--login locations--current">
          <div className="locations__item">
            {randomCity && (
              <Link
                className="locations__item-link"
                to={AppRoute.ROOT}
                onClick={onRandomCityClick}
              >
                <span>{randomCity}</span>
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

const LoginScreen = memo(LoginScreenComponent);

export default LoginScreen;
