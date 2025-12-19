import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from './const';
import { PrivateRoute } from './components/private-route/private-route';
import { FavoritesPage as Favorites } from './pages/favorites-page/favorites-page';
import { LoginPage as Login } from './pages/login-page/login-page';
import { MainPage as Main } from './pages/main-page/main-page';
import { NotFoundPage as PageNotFound } from './pages/not-found-page/not-found-page';
import { OfferPage as Offer } from './pages/offer-page/offer-page';

function App(): React.JSX.Element {
  const authorizationStatus = AuthorizationStatus.Auth;

  return (
    <BrowserRouter>
      <Routes>
        <Route path={AppRoute.Root} element={<Main />} />
        <Route path={AppRoute.Login} element={<Login />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute authorizationStatus={authorizationStatus}>
              <Favorites />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Offer} element={<Offer />} />
        <Route path={AppRoute.NotFound} element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
