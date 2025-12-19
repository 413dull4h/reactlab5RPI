import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CitiesCardList } from '../../components/cities-card-list/cities-card-list';
import { CitiesList } from '../../components/cities-list/cities-list';
import { Logo } from '../../components/logo/logo';
import { Map } from '../../components/map/map';
import { SortOptions } from '../../components/sort-options/sort-options';
import { AppRoute, CITIES_LOCATION, SortOffersType } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { changeCity, fillOffers } from '../../store/action';
import type { CityOffer, OffersList } from '../../types/offer';
import type { SortType } from '../../types/sort';
import { getOffersByCity, sortOffers } from '../../utils';

function MainPage(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const selectedCity = useAppSelector((state) => state.city);
  const offers = useAppSelector((state) => state.offers);

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [selectedSortType, setSelectedSortType] = useState<SortType>(
    SortOffersType.Popular,
  );

  useEffect(() => {
    setActiveOfferId(null);
  }, [selectedCity.name]);

  const favoritesCount = useMemo(
    () => offers.filter((offer) => offer.isFavorite).length,
    [offers],
  );

  const filteredOffers = useMemo(
    () => getOffersByCity(offers, selectedCity.name),
    [offers, selectedCity.name],
  );

  const offersList: OffersList = useMemo(
    () =>
      filteredOffers.map((offer) => ({
        id: offer.id,
        title: offer.title,
        type: offer.type,
        price: offer.price,
        isPremium: offer.isPremium,
        previewImage: offer.previewImage,
        rating: offer.rating,
        isFavorite: offer.isFavorite,
      })),
    [filteredOffers],
  );

  const sortedOffersList = useMemo(
    () => sortOffers(offersList, selectedSortType),
    [offersList, selectedSortType],
  );

  const handleCitySelect = useCallback(
    (city: CityOffer) => {
      dispatch(changeCity(city));
    },
    [dispatch],
  );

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

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo className="header__logo-link header__logo-link--active" />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link
                    className="header__nav-link header__nav-link--profile"
                    to={AppRoute.Favorites}
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                      Myemail@gmail.com
                    </span>
                    <span className="header__favorite-count">{favoritesCount}</span>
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

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <CitiesList
            cities={CITIES_LOCATION}
            selectedCity={selectedCity}
            onCitySelect={handleCitySelect}
          />
        </div>
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">
                {filteredOffers.length} places to stay in {selectedCity.name}
              </b>
              <SortOptions
                selectedSortType={selectedSortType}
                onSortTypeChange={setSelectedSortType}
              />
              <div className="cities__places-list places__list tabs__content">
                <CitiesCardList
                  offersList={sortedOffersList}
                  onCardHover={setActiveOfferId}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              </div>
            </section>
            <div className="cities__right-section">
              <Map
                className="cities__map map"
                city={selectedCity}
                offers={filteredOffers}
                selectedOfferId={activeOfferId}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export { MainPage };

