import ReviewsList from '../../components/reviews-list/reviews-list';
import PlacesList from '../../components/places-list/places-list';
import Map from '../../components/map/map';
import OfferGallery from '../../components/offer-gallery/offer-gallery';
import OfferHost from '../../components/offer-host/offer-host';
import LoadingScreen from '../loading-screen/loading-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import BookmarkButton from '../../components/bookmark-button/bookmark-button';
import { calcRatingPercent } from '../../utils/common';
import { useParams } from 'react-router-dom';
import { api } from '../../store';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useState, useEffect, memo } from 'react';
import { ApiRoute, NEAR_OFFERS_LIST_ITEMS_COUNT } from '../../const';
import type { FullOffer, Offer } from '../../types/offers';

function OfferScreenComponent() {
  const { id } = useParams();
  const [offerNotFound, setOfferNotFound] = useState(false);
  const [offer, setOffer] = useState<FullOffer | null>(null);
  const [nearOffers, setNearOffers] = useState<Offer[]>([]);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();

    const fetchOffer = async () => {
      try {
        const { data } = await api.get<FullOffer>(`${ApiRoute.OFFERS}/${id}`, {
          signal: controller.signal,
        });
        setOffer(data);
      } catch (err) {
        if (axios.isCancel(err)) {
          return;
        }

        setOfferNotFound(true);
      }
    };

    const fetchNearOffers = async () => {
      try {
        const { data } = await api.get<Offer[]>(
          `${ApiRoute.OFFERS}/${id}/nearby`,
          { signal: controller.signal },
        );
        setNearOffers(data.slice(0, NEAR_OFFERS_LIST_ITEMS_COUNT));
      } catch (err) {
        if (!axios.isCancel(err)) {
          toast.warn('Failed to load nearby offers');
        }
      }
    };

    fetchOffer();
    fetchNearOffers();

    return () => {
      controller.abort();
    };
  }, [id]);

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
              <BookmarkButton
                offer={offer}
                classNamePrefix={'offer'}
                iconWidth="31"
                iconHeight="33"
              />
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
              <li className="offer__feature offer__feature--entire">{type}</li>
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
  );
}

const OfferScreen = memo(OfferScreenComponent);

export default OfferScreen;
