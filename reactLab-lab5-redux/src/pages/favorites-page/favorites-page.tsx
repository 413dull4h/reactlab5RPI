import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FavoriteCardList } from '../../components/favorite-card-list/favorite-card-list';
import { Logo } from '../../components/logo/logo';
import { AppRoute } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fillOffers } from '../../store/action';
import type { FullOffer } from '../../types/offer';

function FavoritesPage(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const offers = useAppSelector((state) => state.offers);

  const handleFavoriteToggle = useCallback(
    (offerId: string) => {
      dispatch(
        fillOffers(
          offers.map((offer) =>
            offer.id === offerId
              ? { ...offer, isFavorite: !offer.isFavorite }
              : offer,
          ),
        ),
      );
    },
    [dispatch, offers],
  );

  const favoriteOffers = offers.filter((offer) => offer.isFavorite);
  const isEmpty = favoriteOffers.length === 0;

  const favoritesByCity = favoriteOffers.reduce<Record<string, FullOffer[]>>(
    (acc, offer) => {
      acc[offer.city.name] ??= [];
      acc[offer.city.name].push(offer);
      return acc;
    },
    {},
  );

  const cityNames = Object.keys(favoritesByCity);

  return (
    <div className={`page${isEmpty ? ' page--favorites-empty' : ''}`}>
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo className="header__logo-link" />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link
                    className="header__nav-link header__nav-link--profile"
                    to={AppRoute.Favorites}
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper" />
                    <span className="header__user-name user__name">
                      Myemail@gmail.com
                    </span>
                    <span className="header__favorite-count">
                      {favoriteOffers.length}
                    </span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <a className="header__nav-link" href="#">
                    <span className="header__signout">Sign out</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main
        className={`page__main page__main--favorites${isEmpty ? ' page__main--favorites-empty' : ''}`}
      >
        <div className="page__favorites-container container">
          {isEmpty ? (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            </section>
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {cityNames.map((cityName) => (
                  <li className="favorites__locations-items" key={cityName}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <a className="locations__item-link" href="#">
                          <span>{cityName}</span>
                        </a>
                      </div>
                    </div>
                    <div className="favorites__places">
                      <FavoriteCardList
                        offers={favoritesByCity[cityName]}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <footer className={isEmpty ? 'footer' : 'footer container'}>
        <Logo
          className="footer__logo-link"
          imgClassName="footer__logo"
          width={64}
          height={33}
        />
      </footer>
    </div>
  );
}

export { FavoritesPage };

