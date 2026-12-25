import { render, screen } from '@testing-library/react';
import {MemoryHistory, createMemoryHistory} from 'history';
import { withHistory, withStore } from '../../utils/mock-component';
import { AuthorizationStatus, NameSpace, AppRoute } from '../../const';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from './private-route';

describe('Component: PrivateRoute', () => {
  let mockHistory: MemoryHistory;

  beforeAll(() => {
    mockHistory = createMemoryHistory();
  });

  beforeEach(() => {
    mockHistory.push(AppRoute.FAVORITES);
  });

  it('should render component for public route, when user is not authorized', () => {
    const expectedText = 'Public Route';
    const notExpectedText = 'Private Route';
    const { withStoreComponent } = withStore(<PrivateRoute><h1>{notExpectedText}</h1></PrivateRoute>, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
    });
    const preparedComponent = withHistory(
      <Routes>
        <Route path={AppRoute.FAVORITES} element={withStoreComponent} />
        <Route path={AppRoute.LOGIN} element={<h1>{expectedText}</h1>} />
      </Routes>,
      mockHistory
    );
    render(preparedComponent);
    expect(screen.getByText(expectedText)).toBeInTheDocument();
    expect(screen.queryByText(notExpectedText)).not.toBeInTheDocument();
  });

  it('should render component for private route, when user is authorized', () => {
    const expectedText = 'Private Route';
    const notExpectedText = 'Public Route';
    const { withStoreComponent } = withStore(<PrivateRoute><h1>{expectedText}</h1></PrivateRoute>, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.AUTH,
        user: null,
      },
    });
    const preparedComponent = withHistory(
      <Routes>
        <Route path={AppRoute.FAVORITES} element={withStoreComponent} />
        <Route path={AppRoute.LOGIN} element={<h1>{expectedText}</h1>} />
      </Routes>,
      mockHistory
    );
    render(preparedComponent);
    expect(screen.getByText(expectedText)).toBeInTheDocument();
    expect(screen.queryByText(notExpectedText)).not.toBeInTheDocument();
  });
});
