import { Routes, Route } from 'react-router-dom';
import MainScreen from '../../pages/main-screen/main-screen';
import LoginScreen from '../../pages/login-screen/login-screen';
import FavoritesScreen from '../../pages/favorites-screen/favorites-screen';
import OfferScreen from '../../pages/offer-screen/offer-screen';
import NotFoundScreen from '../../pages/not-found-screen/not-found-screen';
import PrivateRoute from '../private-route/private-route';
import Header from '../header/header';
import LoadingScreen from '../../pages/loading-screen/loading-screen';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';
import HistoryRouter from '../history-route/history-route';
import browserHistory from '../../browser-history';

function App() {
  const authorizationStatus = useAppSelector(
    (state) => state.authorizationStatus,
  );
  const isOffersDataLoading = useAppSelector(
    (state) => state.isOffersDataLoading,
  );
  const offersList = useAppSelector((state) => state.offers);

  if (
    authorizationStatus === AuthorizationStatus.Unknown ||
    isOffersDataLoading
  ) {
    return <LoadingScreen />;
  }

  return (
    <HistoryRouter history={browserHistory}>
      <Routes>
        <Route
          path={AppRoute.ROOT}
          element={<MainScreen header={<Header />} offers={offersList} />}
        />
        <Route
          path={AppRoute.LOGIN}
          element={<LoginScreen header={<Header />} />}
        />
        <Route
          path={AppRoute.FAVORITES}
          element={
            <PrivateRoute>
              <FavoritesScreen header={<Header />} offers={offersList} />
            </PrivateRoute>
          }
        />
        <Route
          path={AppRoute.OFFER}
          element={<OfferScreen header={<Header />} />}
        />
        <Route path={AppRoute.NOT_FOUND} element={<NotFoundScreen />} />
      </Routes>
    </HistoryRouter>
  );
}

export default App;
