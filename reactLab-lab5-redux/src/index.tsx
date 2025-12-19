import React from 'react';
import ReactDOM from 'react-dom/client';
import 'leaflet/dist/leaflet.css';
import { Provider } from 'react-redux';
import App from './app';
import { offers } from './mocks/offers';
import { fillOffers } from './store/action';
import { store } from './store';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

store.dispatch(fillOffers(offers));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
