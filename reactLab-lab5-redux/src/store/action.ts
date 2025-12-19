import { createAction } from '@reduxjs/toolkit';
import type { CityOffer, FullOffer } from '../types/offer';

const changeCity = createAction<CityOffer, 'city/change'>('city/change');
const fillOffers = createAction<FullOffer[], 'offers/fill'>('offers/fill');

export { changeCity, fillOffers };
