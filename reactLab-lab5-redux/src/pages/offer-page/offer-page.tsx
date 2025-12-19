import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CommentForm } from '../../components/comment-form/comment-form';
import { CitiesCardList } from '../../components/cities-card-list/cities-card-list';
import { Logo } from '../../components/logo/logo';
import { Map } from '../../components/map/map';
import { ReviewsList } from '../../components/reviews-list/reviews-list';
import { AppRoute } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { reviews as initialReviews } from '../../mocks/reviews';
import { fillOffers } from '../../store/action';
import { NotFoundPage } from '../not-found-page/not-found-page';
import type { Review as ReviewType } from '../../types/review';

function OfferPage(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const offers = useAppSelector((state) => state.offers);
  const [allReviews, setAllReviews] = useState<ReviewType[]>(initialReviews);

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

  const { id } = useParams();
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const offer = offers.find((item) => item.id === id);
  const favoritesCount = offers.filter((item) => item.isFavorite).length;

  if (!offer) {
    return <NotFoundPage />;
  }

  const nearbyOffers = offers
    .filter(
      (item) => item.city.name === offer.city.name && item.id !== offer.id,
    )
    .slice(0, 3);
  const mapOffers = [offer, ...nearbyOffers];
  const selectedOfferId = activeOfferId ?? offer.id;
  const offerReviews = allReviews.filter((review) => review.offerId === offer.id);

  const handleReviewSubmit = useCallback(
    (reviewData: { comment: string; rating: number }) => {
      const newReview: ReviewType = {
        id: `new-${offer.id}-${Date.now()}`,
        offerId: offer.id,
        date: new Date().toISOString(),
        user: {
          name: 'You',
          avatarUrl: '/img/avatar-max.jpg',
          isPro: false,
        },
        comment: reviewData.comment,
        rating: reviewData.rating,
      };
      setAllReviews((prevReviews) => [newReview, ...prevReviews]);
    },
    [offer.id],
  );

  const ratingWidth = `${Math.round(offer.rating) * 20}%`;

  return (
    <div className="page">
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

      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {offer.images.map((image, index) => (
                <div className="offer__image-wrapper" key={`${image}-${index}`}>
                  <img className="offer__image" src={image} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {offer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{offer.title}</h1>
                <button
                  className={`offer__bookmark-button button${offer.isFavorite ? ' offer__bookmark-button--active' : ''}`}
                  type="button"
                  onClick={() => handleFavoriteToggle(offer.id)}
                >
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use href="/img/sprite.svg#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">
                    {offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
                  </span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: ratingWidth }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {offer.rating}
                </span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {offer.type}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {offer.bedrooms} Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {offer.maxAdults} adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{offer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((good) => (
                    <li className="offer__inside-item" key={good}>
                      {good}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={`offer__avatar-wrapper${offer.host.isPro ? ' offer__avatar-wrapper--pro' : ''} user__avatar-wrapper`}
                  >
                    <img
                      className="offer__avatar user__avatar"
                      src={offer.host.avatarUrl}
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">{offer.host.name}</span>
                  {offer.host.isPro && (
                    <span className="offer__user-status">Pro</span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{offer.description}</p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <h2 className="reviews__title">
                  Reviews &middot; <span className="reviews__amount">{offerReviews.length}</span>
                </h2>
                <ReviewsList reviews={offerReviews} />
                <CommentForm onSubmitReview={handleReviewSubmit} />
              </section>
            </div>
          </div>
          <Map
            className="offer__map map"
            city={offer.city}
            offers={mapOffers}
            selectedOfferId={selectedOfferId}
          />
        </section>

        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <div className="near-places__list places__list">
              <CitiesCardList
                offersList={nearbyOffers}
                onCardHover={setActiveOfferId}
                onFavoriteToggle={handleFavoriteToggle}
                cardClassName="near-places__card place-card"
                imageWrapperClassName="near-places__image-wrapper place-card__image-wrapper"
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export { OfferPage };
