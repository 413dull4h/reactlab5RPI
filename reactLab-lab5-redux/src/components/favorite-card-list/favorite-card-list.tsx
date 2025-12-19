import type { OffersListItem } from '../../types/offer';
import { FavoriteCard } from '../favorite-card/favorite-card';

type FavoriteCardListProps = {
  offers: OffersListItem[];
  onFavoriteToggle?: (offerId: string) => void;
};

function FavoriteCardList({
  offers,
  onFavoriteToggle,
}: FavoriteCardListProps): React.JSX.Element {
  return (
    <>
      {offers.map((offer) => (
        <FavoriteCard
          key={offer.id}
          {...offer}
          onFavoriteToggle={onFavoriteToggle}
        />
      ))}
    </>
  );
}

export { FavoriteCardList };
