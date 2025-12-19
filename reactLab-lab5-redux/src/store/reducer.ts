import type { AppAction, State } from '../types/state';
import { CITIES_LOCATION } from '../const';
import { changeCity, fillOffers } from './action';

const initialState: State = {
  city: CITIES_LOCATION[0],
  offers: [],
};

function reducer(state: State = initialState, action: AppAction): State {
  switch (action.type) {
    case changeCity.type:
      return { ...state, city: action.payload };
    case fillOffers.type:
      return { ...state, offers: action.payload };
    default:
      return state;
  }
}

export { reducer };
