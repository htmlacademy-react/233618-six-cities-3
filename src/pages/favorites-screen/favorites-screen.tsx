import PlaceCard from '../../components/place-card/place-card';
import { useAppSelector } from '../../hooks';
import { getFavoritesOffers } from '../../store/app-data/selectors';
import cn from 'classnames';

function FavoritesScreen() {
  const favoritesOffers = useAppSelector(getFavoritesOffers);
  const isEmpty = !favoritesOffers.length;
  const cities = [...new Set(favoritesOffers.map((offer) => offer.city.name))];

  return (
    <>
      <main
        className={cn('page__main page__main--favorites', {
          'page__main--favorites-empty': isEmpty,
        })}
      >
        <div className="page__favorites-container container">
          <section className={cn('favorites', { 'favorites--empty': isEmpty })}>
            <h1
              className={cn({
                ['favorites__title']: !isEmpty,
                ['visually-hidden']: isEmpty,
              })}
            >
              {isEmpty ? 'Favorites (empty)' : 'Saved listing'}
            </h1>
            {isEmpty ? (
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future
                  trips.
                </p>
              </div>
            ) : (
              <ul className="favorites__list">
                {cities.map((city) => (
                  <li key={city} className="favorites__locations-items">
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <a className="locations__item-link" href="#">
                          <span>{city}</span>
                        </a>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {favoritesOffers
                        .filter((offer) => offer.city.name === city)
                        .map((offer) => (
                          <PlaceCard
                            key={offer.id}
                            offer={offer}
                            classNamePrefix={'favorites'}
                          />
                        ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
      <footer className="footer container">
        <a className="footer__logo-link" href="main.html">
          <img
            className="footer__logo"
            src="img/logo.svg"
            alt="6 cities logo"
            width="64"
            height="33"
          />
        </a>
      </footer>
    </>
  );
}

export default FavoritesScreen;
