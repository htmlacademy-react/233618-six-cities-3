import { useCallback, memo, MouseEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { logoutAction } from '../../store/api-actions';
import { Link } from 'react-router-dom';
import { AuthorizationStatus, AppRoute } from '../../const';
import {
  getAuthorizationStatus,
  getUser,
} from '../../store/user-process/selectors';
import { getFavoritesOffers } from '../../store/app-data/selectors';

function HeaderNavigationComponent() {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);
  const favoritesOffers = useAppSelector(getFavoritesOffers);

  const logoutClickHandler = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      dispatch(logoutAction());
    },
    [dispatch],
  );

  return (
    <nav className="header__nav">
      <ul className="header__nav-list">
        {authorizationStatus === AuthorizationStatus.AUTH && user ? (
          <>
            <li className="header__nav-item user">
              <Link
                className="header__nav-link header__nav-link--profile"
                to={AppRoute.FAVORITES}
              >
                <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                <span className="header__user-name user__name">
                  {user.email}
                </span>
                <span className="header__favorite-count">
                  {favoritesOffers.length}
                </span>
              </Link>
            </li>
            <li className="header__nav-item">
              <Link
                className="header__nav-link"
                to="#"
                onClick={logoutClickHandler}
              >
                <span className="header__signout">Sign out</span>
              </Link>
            </li>
          </>
        ) : (
          <li className="header__nav-item user">
            <Link
              className="header__nav-link header__nav-link--profile"
              to={AppRoute.LOGIN}
            >
              <div className="header__avatar-wrapper user__avatar-wrapper"></div>
              <span className="header__login">Sign in</span>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

const HeaderNavigation = memo(HeaderNavigationComponent);

export default HeaderNavigation;
