import { memo } from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function LogoComponent() {
  return (
    <Link
      className="header__logo-link header__logo-link--active"
      data-testid="logo-container"
      to={AppRoute.ROOT}
    >
      <img
        className="header__logo"
        data-testid="logo-image"
        src="img/logo.svg"
        alt="6 cities logo"
        width="81"
        height="41"
      />
    </Link>
  );
}

const Logo = memo(LogoComponent);

export default Logo;
