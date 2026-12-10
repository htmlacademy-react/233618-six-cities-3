import HeaderNavigation from '../header-navigation/header-navigation';
import Logo from '../logo/logo';
import { useLocation } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Logo />
          </div>
          {useLocation().pathname !== '/login' && <HeaderNavigation />}
        </div>
      </div>
    </header>
  );
}

export default Header;
