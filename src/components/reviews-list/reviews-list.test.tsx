import { render, screen } from '@testing-library/react';
import MockAdapter from 'axios-mock-adapter';
import { withHistory, withStore } from '../../utils/mock-component';
import { makeFakeReview } from '../../utils/mocks';
import {
  ApiRoute,
  AuthorizationStatus,
  NameSpace,
  OFFER_REVIEWS_LIST_ITEMS_COUNT,
} from '../../const';
import { api } from '../../store';
import ReviewsList from './reviews-list';

const mockReviews = Array.from(
  { length: OFFER_REVIEWS_LIST_ITEMS_COUNT + 1 },
  (_, index) => ({
    ...makeFakeReview(),
    id: String(index),
    comment: `Comment ${index}`,
    date: new Date(Date.UTC(2024, 0, index + 1)).toISOString(),
  }),
);

describe('Component: ReviewsList', () => {
  const mockApi = new MockAdapter(api);

  afterAll(() => mockApi.restore());

  it('should render the newest reviews first and no more than the limit', async () => {
    mockApi.onGet(`${ApiRoute.COMMENTS}/1`).reply(200, mockReviews);
    const { withStoreComponent } = withStore(<ReviewsList offerId="1" />, {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.NO_AUTH,
        user: null,
      },
    });

    render(withHistory(withStoreComponent));

    const items = await screen.findAllByRole('listitem');
    const expectedComments = mockReviews
      .map((review) => review.comment)
      .reverse()
      .slice(0, OFFER_REVIEWS_LIST_ITEMS_COUNT);

    expect(items).toHaveLength(OFFER_REVIEWS_LIST_ITEMS_COUNT);
    expect(
      items.map((item) => item.querySelector('.reviews__text')?.textContent),
    ).toEqual(expectedComments);
    expect(screen.getByRole('heading').textContent).toBe(
      `Reviews · ${mockReviews.length}`,
    );
  });
});
