import type { FullOffer } from '../types/offer';

const offers: FullOffer[] = [
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'Apartment',
    price: 120,
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.8894,
        zoom: 12,
      },
    },
    location: {
      latitude: 52.3909553943508,
      longitude: 4.85309666406198,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 4.8,
    description:
      'A quiet cozy and picturesque that hides behind a river by the unique lightness of Amsterdam.',
    bedrooms: 3,
    goods: ['Wi-Fi', 'Washing machine', 'Towels', 'Heating', 'Coffee machine'],
    host: {
      name: 'Angelina',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    images: [
      '/img/room.jpg',
      '/img/apartment-01.jpg',
      '/img/apartment-02.jpg',
      '/img/apartment-03.jpg',
      '/img/studio-01.jpg',
      '/img/apartment-01.jpg',
    ],
    maxAdults: 4,
    previewImage: '/img/apartment-01.jpg',
  },
  {
    id: '2',
    title: 'Wood and stone place',
    type: 'Private room',
    price: 80,
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.8894,
        zoom: 12,
      },
    },
    location: {
      latitude: 52.3609553943508,
      longitude: 4.85309666406198,
      zoom: 16,
    },
    isFavorite: true,
    isPremium: false,
    rating: 4.2,
    description:
      'Cozy room with everything you need. Great access to public transport and local cafes.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Kitchen', 'Cable TV', 'Fridge'],
    host: {
      name: 'Max',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    images: [
      '/img/room.jpg',
      '/img/room-small.jpg',
      '/img/apartment-02.jpg',
      '/img/apartment-03.jpg',
    ],
    maxAdults: 2,
    previewImage: '/img/room-small.jpg',
  },
  {
    id: '3',
    title: 'Eiffel View Loft',
    type: 'Apartment',
    price: 160,
    city: {
      name: 'Paris',
      location: {
        latitude: 48.85661,
        longitude: 2.35222,
        zoom: 12,
      },
    },
    location: {
      latitude: 48.86061,
      longitude: 2.33764,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.4,
    description:
      'Bright loft near the river with a calm street and quick metro access.',
    bedrooms: 2,
    goods: ['Wi-Fi', 'Kitchen', 'Washing machine', 'Coffee machine'],
    host: {
      name: 'Sophie',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    images: [
      '/img/apartment-02.jpg',
      '/img/apartment-03.jpg',
      '/img/studio-01.jpg',
    ],
    maxAdults: 3,
    previewImage: '/img/apartment-02.jpg',
  },
  {
    id: '4',
    title: 'Riverside City Studio',
    type: 'Studio',
    price: 95,
    city: {
      name: 'Cologne',
      location: {
        latitude: 50.9375,
        longitude: 6.9603,
        zoom: 12,
      },
    },
    location: {
      latitude: 50.93861,
      longitude: 6.95386,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 4.9,
    description:
      'Compact studio close to the river, cafes, and the old town.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Heating', 'Coffee machine', 'Cable TV'],
    host: {
      name: 'Lukas',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    images: [
      '/img/studio-01.jpg',
      '/img/room.jpg',
      '/img/apartment-03.jpg',
    ],
    maxAdults: 2,
    previewImage: '/img/apartment-03.jpg',
  },
  {
    id: '5',
    title: 'Grand Place Escape',
    type: 'Apartment',
    price: 110,
    city: {
      name: 'Brussels',
      location: {
        latitude: 50.8503,
        longitude: 4.3517,
        zoom: 12,
      },
    },
    location: {
      latitude: 50.84673,
      longitude: 4.35244,
      zoom: 16,
    },
    isFavorite: true,
    isPremium: false,
    rating: 4.1,
    description:
      'Bright apartment near the square with easy access to museums.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Kitchen', 'Dishwasher', 'Towels'],
    host: {
      name: 'Emma',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: false,
    },
    images: [
      '/img/apartment-01.jpg',
      '/img/apartment-02.jpg',
      '/img/room.jpg',
    ],
    maxAdults: 2,
    previewImage: '/img/apartment-01.jpg',
  },
  {
    id: '6',
    title: 'Harbor Lights Apartment',
    type: 'Apartment',
    price: 140,
    city: {
      name: 'Hamburg',
      location: {
        latitude: 53.5511,
        longitude: 9.9937,
        zoom: 12,
      },
    },
    location: {
      latitude: 53.5482,
      longitude: 9.9902,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 4.6,
    description:
      'Harbor views with a warm interior and quick access to transit.',
    bedrooms: 2,
    goods: ['Wi-Fi', 'Air conditioning', 'Washing machine', 'Kitchen'],
    host: {
      name: 'Jonas',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: true,
    },
    images: [
      '/img/apartment-02.jpg',
      '/img/studio-01.jpg',
      '/img/apartment-03.jpg',
    ],
    maxAdults: 3,
    previewImage: '/img/apartment-02.jpg',
  },
  {
    id: '7',
    title: 'Old Town Cozy Room',
    type: 'Private room',
    price: 75,
    city: {
      name: 'Dusseldorf',
      location: {
        latitude: 51.2277,
        longitude: 6.7735,
        zoom: 12,
      },
    },
    location: {
      latitude: 51.2291,
      longitude: 6.7766,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.0,
    description:
      'Cozy room close to the old town with easy evening strolls.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Heating', 'Towels'],
    host: {
      name: 'Mia',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: false,
    },
    images: [
      '/img/room-small.jpg',
      '/img/room.jpg',
      '/img/apartment-01.jpg',
    ],
    maxAdults: 2,
    previewImage: '/img/room-small.jpg',
  },
  {
    id: '8',
    title: 'Montmartre Studio',
    type: 'Studio',
    price: 105,
    city: {
      name: 'Paris',
      location: {
        latitude: 48.85661,
        longitude: 2.35222,
        zoom: 12,
      },
    },
    location: {
      latitude: 48.8867,
      longitude: 2.3431,
      zoom: 16,
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.7,
    description:
      'Compact studio on a calm street with bakeries around the corner.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Kitchen', 'Coffee machine', 'Towels'],
    host: {
      name: 'Leo',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: true,
    },
    images: [
      '/img/studio-01.jpg',
      '/img/room.jpg',
      '/img/apartment-02.jpg',
    ],
    maxAdults: 2,
    previewImage: '/img/room.jpg',
  },
];

export { offers };
