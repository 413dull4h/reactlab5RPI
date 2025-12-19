import type { CityOffer, FullOffer } from './offer';
import { changeCity, fillOffers } from '../store/action';

export type State = {
  city: CityOffer;
  offers: FullOffer[];
};

export type AppAction =
  | ReturnType<typeof changeCity>
  | ReturnType<typeof fillOffers>;
