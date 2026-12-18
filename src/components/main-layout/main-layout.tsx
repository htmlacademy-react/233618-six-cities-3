import Header from '../header/header';
import { PropsWithChildren } from 'react';
import { useLocation, matchPath } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { getFavoritesOffers } from '../../store/app-data/selectors';
import { AppRoute } from '../../const';
import cn from 'classnames';

function MainLayout({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const favoritesOffers = useAppSelector(getFavoritesOffers);
  const pageClassName = cn('page', {
    'page--gray page--login': matchPath(pathname, AppRoute.LOGIN),
    'page--gray page--main': matchPath(pathname, AppRoute.ROOT),
    'page--favorites-empty':
      matchPath(pathname, AppRoute.FAVORITES) && !favoritesOffers.length,
  });

  return (
    <div className={pageClassName}>
      <Header />
      {children}
    </div>
  );
}

export default MainLayout;
