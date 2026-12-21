import { memo } from 'react';
import type { FullOffer } from '../../types/offers';
import cn from 'classnames';

type OfferHostProps = {
  offer: FullOffer;
};

function OfferHostComponent({ offer }: OfferHostProps) {
  const {
    host: { isPro, name, avatarUrl },
    description,
  } = offer;

  const avatarWrapperClass = cn('offer__avatar-wrapper user__avatar-wrapper', {
    'offer__avatar-wrapper--pro': isPro,
  });

  return (
    <div className="offer__host">
      <h2 className="offer__host-title">Meet the host</h2>
      <div className="offer__host-user user">
        <div className={avatarWrapperClass}>
          <img
            className="offer__avatar user__avatar"
            src={avatarUrl}
            width="74"
            height="74"
            alt="Host avatar"
          />
        </div>
        <span className="offer__user-name">{name}</span>
        {isPro && <span className="offer__user-status">Pro</span>}
      </div>
      <div className="offer__description">
        <p className="offer__text">{description}</p>
      </div>
    </div>
  );
}

const OfferHost = memo(OfferHostComponent);

export default OfferHost;
