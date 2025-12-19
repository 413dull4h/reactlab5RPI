import { useState } from 'react';
import { SortOffersType } from '../../const';
import type { SortType } from '../../types/sort';

type SortOptionsProps = {
  selectedSortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

const options = Object.values(SortOffersType);

function SortOptions({
  selectedSortType,
  onSortTypeChange,
}: SortOptionsProps): React.JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsOpened((prev) => !prev)}
      >
        {selectedSortType}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use href="/img/sprite.svg#icon-arrow-select"></use>
        </svg>
      </span>
      <ul
        className={`places__options places__options--custom${isOpened ? ' places__options--opened' : ''}`}
      >
        {options.map((option) => (
          <li
            key={option}
            className={`places__option${option === selectedSortType ? ' places__option--active' : ''}`}
            tabIndex={0}
            onClick={(evt) => {
              evt.preventDefault();
              onSortTypeChange(option);
              setIsOpened(false);
            }}
          >
            {option}
          </li>
        ))}
      </ul>
    </form>
  );
}

export { SortOptions };

