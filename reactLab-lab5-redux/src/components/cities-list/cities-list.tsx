import type { CityOffer } from '../../types/offer';

type CitiesListProps = {
  cities: CityOffer[];
  selectedCity: CityOffer;
  onCitySelect: (city: CityOffer) => void;
};

function CitiesList({
  cities,
  selectedCity,
  onCitySelect,
}: CitiesListProps): React.JSX.Element {
  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {cities.map((city) => (
          <li className="locations__item" key={city.name}>
            <a
              className={`locations__item-link tabs__item${city.name === selectedCity.name ? ' tabs__item--active' : ''}`}
              href="#"
              onClick={(evt) => {
                evt.preventDefault();
                onCitySelect(city);
              }}
            >
              <span>{city.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { CitiesList };

