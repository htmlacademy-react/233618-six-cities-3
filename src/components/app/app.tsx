import { Routes, Route } from 'react-router-dom';
import MainLayout from '../main-layout/main-layout';
import MainScreen from '../../pages/main-screen/main-screen';
import LoginScreen from '../../pages/login-screen/login-screen';
import FavoritesScreen from '../../pages/favorites-screen/favorites-screen';
import OfferScreen from '../../pages/offer-screen/offer-screen';
import NotFoundScreen from '../../pages/not-found-screen/not-found-screen';
import PrivateRoute from '../private-route/private-route';
import LoadingScreen from '../../pages/loading-screen/loading-screen';
import ErrorScreen from '../../pages/error-screen/error-screen';
import { AppRoute } from '../../const';
import { useAppSelector } from '../../hooks';
import HistoryRouter from '../history-route/history-route';
import browserHistory from '../../browser-history';
import { getAuthCheckedStatus } from '../../store/user-process/selectors';
import { getErrorStatus } from '../../store/app-data/selectors';
import {
  getOffersDataLoadingStatus,
  getOffers,
} from '../../store/app-data/selectors';

function App() {
  const isAuthChecked = useAppSelector(getAuthCheckedStatus);
  const isOffersDataLoading = useAppSelector(getOffersDataLoadingStatus);
  const offersList = useAppSelector(getOffers);
  const hasError = useAppSelector(getErrorStatus);

  if (!isAuthChecked || isOffersDataLoading) {
    return <LoadingScreen />;
  }

  if (hasError) {
    return <ErrorScreen />;
  }

  return (
    <HistoryRouter history={browserHistory}>
      <MainLayout>
        <Routes>
          <Route
            path={AppRoute.ROOT}
            element={<MainScreen offers={offersList} />}
          />
          <Route path={AppRoute.LOGIN} element={<LoginScreen />} />
          <Route
            path={AppRoute.FAVORITES}
            element={
              <PrivateRoute>
                <FavoritesScreen />
              </PrivateRoute>
            }
          />
          <Route path={AppRoute.OFFER} element={<OfferScreen />} />
          <Route path={AppRoute.NOT_FOUND} element={<NotFoundScreen />} />
        </Routes>
      </MainLayout>
    </HistoryRouter>
  );
}

export default App;
