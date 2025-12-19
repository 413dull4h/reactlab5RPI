import type { OffersList } from '../types/offer';

const offersList: OffersList = [
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'Apartment',
    price: 120,
    isPremium: true,
    previewImage: '/img/apartment-01.jpg',
    rating: 4.8,
    isFavorite: false,
  },
  {
    id: '2',
    title: 'Wood and stone place',
    type: 'Private room',
    price: 80,
    isPremium: false,
    previewImage: '/img/room-small.jpg',
    rating: 4.2,
    isFavorite: true,
  },
  {
    id: '3',
    title: 'Canal View Prinsengracht',
    type: 'Apartment',
    price: 132,
    isPremium: false,
    previewImage: '/img/apartment-02.jpg',
    rating: 4.5,
    isFavorite: true,
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'Apartment',
    price: 180,
    isPremium: true,
    previewImage: '/img/apartment-03.jpg',
    rating: 5,
    isFavorite: false,
  },
];

export { offersList };
