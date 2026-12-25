import { render, screen } from '@testing-library/react';
import { withStore } from '../../utils/mock-component';
import { makeFakeOffer } from '../../utils/mocks';
import { AuthorizationStatus, NameSpace } from '../../const';
import BookmarkButton from './bookmark-button';

function renderButton(isFavorite: boolean) {
  const { withStoreComponent } = withStore(
    <BookmarkButton
      offer={{ ...makeFakeOffer(), isFavorite }}
      classNamePrefix="place-card"
      iconWidth="18"
      iconHeight="19"
    />,
    {
      [NameSpace.USER]: {
        authorizationStatus: AuthorizationStatus.AUTH,
        user: null,
      },
    },
  );

  render(withStoreComponent);
}

describe('Component: BookmarkButton', () => {
  it('should render correctly when offer is not in favorites', () => {
    renderButton(false);

    const button = screen.getByRole('button', { name: 'To bookmarks' });

    expect(button).toHaveClass('place-card__bookmark-button');
    expect(button).not.toHaveClass('place-card__bookmark-button--active');
  });

  it('should render correctly when offer is in favorites', () => {
    renderButton(true);

    expect(screen.getByRole('button', { name: 'In bookmarks' })).toHaveClass(
      'place-card__bookmark-button--active',
    );
  });
});
