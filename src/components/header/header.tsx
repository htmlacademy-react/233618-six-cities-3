import { memo } from 'react';
import HeaderNavigation from '../header-navigation/header-navigation';
import Logo from '../logo/logo';
import { useLocation, matchPath } from 'react-router-dom';
import { AppRoute } from '../../const';

function HeaderComponent() {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Logo />
          </div>
          {!matchPath(pathname, AppRoute.LOGIN) && <HeaderNavigation />}
        </div>
      </div>
    </header>
  );
}

const Header = memo(HeaderComponent);

export default Header;
