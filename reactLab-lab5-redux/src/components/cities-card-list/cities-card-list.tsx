import type { OffersList } from '../../types/offer';
import { CitiesCard } from '../cities-card/cities-card';

type CitiesCardListProps = {
  offersList: OffersList;
  onCardHover?: (offerId: string | null) => void;
  onFavoriteToggle?: (offerId: string) => void;
  cardClassName?: string;
  imageWrapperClassName?: string;
};

function CitiesCardList({
  offersList,
  onCardHover,
  onFavoriteToggle,
  cardClassName,
  imageWrapperClassName,
}: CitiesCardListProps): React.JSX.Element {
  return (
    <>
      {offersList.map((offer) => (
        <CitiesCard
          key={offer.id}
          {...offer}
          onHover={onCardHover}
          onFavoriteToggle={onFavoriteToggle}
          cardClassName={cardClassName}
          imageWrapperClassName={imageWrapperClassName}
        />
      ))}
    </>
  );
}

export { CitiesCardList };
