import { render, screen } from '@testing-library/react';
import MockAdapter from 'axios-mock-adapter';
import { createMemoryHistory } from 'history';
import { Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeFullOffer, makeFakeOffer } from '../../utils/mocks';
import {
  ApiRoute,
  AppRoute,
  AuthorizationStatus,
  NameSpace,
  NEAR_OFFERS_LIST_ITEMS_COUNT,
} from '../../const';
import { api } from '../../store';
import OfferScreen from './offer-screen';

vi.mock('../../components/map/map', () => ({
  default: () => <div data-testid="map" />,
}));

function renderScreen() {
  const history = createMemoryHistory();
  history.push('/offer/1');
  const { withStoreComponent } = withStore(<OfferScreen />, {
    [NameSpace.USER]: {
      authorizationStatus: AuthorizationStatus.NO_AUTH,
      user: null,
    },
  });

  render(
    withHistory(
      <Routes>
        <Route path={AppRoute.OFFER} element={withStoreComponent} />
      </Routes>,
      history,
    ),
  );
}

describe('Component: OfferScreen', () => {
  const mockApi = new MockAdapter(api);

  beforeAll(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  beforeEach(() => {
    mockApi.reset();
    mockApi.onGet(`${ApiRoute.COMMENTS}/1`).reply(200, []);
  });

  afterAll(() => {
    mockApi.restore();
    vi.restoreAllMocks();
  });

  it('should render loading screen while offer is loading', () => {
    mockApi.onGet().reply(() => new Promise(() => {}));

    renderScreen();

    expect(screen.getByText('Loading ...')).toBeInTheDocument();
  });

  it('should render offer with nearby offers', async () => {
    const offer = {
      ...makeFakeFullOffer(),
      id: '1',
      title: 'Current offer',
      price: 500,
    };
    const nearOffers = Array.from(
      { length: NEAR_OFFERS_LIST_ITEMS_COUNT + 1 },
      (_, index) => ({ ...makeFakeOffer(), id: `near-${index}` }),
    );
    mockApi.onGet(`${ApiRoute.OFFERS}/1`).reply(200, offer);
    mockApi.onGet(`${ApiRoute.OFFERS}/1/nearby`).reply(200, nearOffers);

    renderScreen();

    expect(
      await screen.findByRole('heading', { name: offer.title }),
    ).toBeInTheDocument();
    expect(await screen.findAllByRole('article')).toHaveLength(
      NEAR_OFFERS_LIST_ITEMS_COUNT,
    );
    expect(screen.getByText(`€${offer.price}`)).toBeInTheDocument();
    expect(screen.getByText(`${offer.bedrooms} Bedrooms`)).toBeInTheDocument();
    expect(
      screen.getByText(`Max ${offer.maxAdults} adults`),
    ).toBeInTheDocument();
    offer.goods.forEach((good) => {
      expect(screen.getByText(good)).toBeInTheDocument();
    });
    expect(screen.getByText('Meet the host')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('should render not found screen when offer failed to load', async () => {
    mockApi.onGet(`${ApiRoute.OFFERS}/1`).reply(404);
    mockApi.onGet(`${ApiRoute.OFFERS}/1/nearby`).reply(200, []);

    renderScreen();

    expect(await screen.findByText('404 Not Found')).toBeInTheDocument();
  });
});
