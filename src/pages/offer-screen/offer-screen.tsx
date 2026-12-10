import ReviewsList from '../../components/reviews-list/reviews-list';
import PlacesList from '../../components/places-list/places-list';
import Map from '../../components/map/map';
import OfferGallery from '../../components/offer-gallery/offer-gallery';
import OfferHost from '../../components/offer-host/offer-host';
import LoadingScreen from '../loading-screen/loading-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import { calcRatingPercent } from '../../utils/common';
import { useParams } from 'react-router-dom';
import { api } from '../../store';
import { useState, useEffect, useCallback } from 'react';
import { APIRoute } from '../../const';
import type { FullOffer, Offer } from '../../types/offers';

type OfferScreenProprs = {
  header: JSX.Element;
};

function OfferScreen({ header }: OfferScreenProprs) {
  const { id } = useParams();
  const [offerNotFound, setOfferNotFound] = useState(false);
  const [offer, setOffer] = useState<FullOffer | null>(null);
  const [nearOffers, setNearOffers] = useState<Offer[]>([]);

  const fetchOffer = useCallback(async () => {
    try {
      const { data } = await api.get<FullOffer>(`${APIRoute.Offers}/${id}`);
      setOffer(data);
    } catch {
      setOfferNotFound(true);
    }
  }, [id]);

  const fetchNearOffers = useCallback(async () => {
    const { data } = await api.get<Offer[]>(`${APIRoute.Offers}/${id}/nearby`);
    setNearOffers(data);
  }, [id]);

  useEffect(() => {
    if (id && (offer === null || offer.id !== id)) {
      fetchOffer();
      fetchNearOffers();
    }
  });

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [id]);

  if (offerNotFound) {
    return <NotFoundScreen />;
  }

  if (offer === null) {
    return <LoadingScreen />;
  }

  const { isPremium, title, rating, type, bedrooms, maxAdults, price, goods } =
    offer;

  return (
    <div className="page">
      {header}

      <main className="page__main page__main--offer">
        <section className="offer">
          <OfferGallery offer={offer} />
          <div className="offer__container container">
            <div className="offer__wrapper">
              {isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{title}</h1>
                <button className="offer__bookmark-button button" type="button">
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${calcRatingPercent(rating)}%` }} />
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {rating}
                </span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {type}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {bedrooms} Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {maxAdults} adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {goods.map((good) => (
                    <li key={good} className="offer__inside-item">
                      {good}
                    </li>
                  ))}
                </ul>
              </div>
              <OfferHost offer={offer} />
              <ReviewsList offerId={id} />
            </div>
          </div>
          <section className="offer__map map">
            <Map
              city={offer.city}
              offers={[...nearOffers, offer]}
              selectedOffer={offer}
            />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <PlacesList offers={nearOffers} isNearPlacesList />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferScreen;
