import { SortOffersType } from './const';
import type { CityOffer, FullOffer, OffersList } from './types/offer';
import type { SortType } from './types/sort';

function getCity(name: string, cities: CityOffer[]): CityOffer | undefined {
  return cities.find((city) => city.name === name);
}

function getOffersByCity(offers: FullOffer[], cityName: string): FullOffer[] {
  return offers.filter((offer) => offer.city.name === cityName);
}

function sortOffers(offers: OffersList, sortType: SortType): OffersList {
  switch (sortType) {
    case SortOffersType.PriceLowToHigh:
      return offers.slice().sort((a, b) => a.price - b.price);
    case SortOffersType.PriceHighToLow:
      return offers.slice().sort((a, b) => b.price - a.price);
    case SortOffersType.TopRatedFirst:
      return offers.slice().sort((a, b) => b.rating - a.rating);
    case SortOffersType.Popular:
    default:
      return offers.slice();
  }
}

export { getCity, getOffersByCity, sortOffers };

