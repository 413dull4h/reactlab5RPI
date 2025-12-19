import type { Review } from '../types/review';

const reviews: Review[] = [
  {
    id: '1',
    offerId: '1',
    date: '2019-04-24',
    user: {
      name: 'Max',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    comment:
      'Quiet street, easy walk to the canals, and a very comfortable bed.',
    rating: 4,
  },
  {
    id: '2',
    offerId: '2',
    date: '2019-05-12',
    user: {
      name: 'Angelina',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    comment:
      'Great location near cafes and transit. The room was spotless.',
    rating: 5,
  },
  {
    id: '3',
    offerId: '3',
    date: '2019-03-02',
    user: {
      name: 'Sophie',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: false,
    },
    comment:
      'Lovely view and bright space. Perfect base to explore the city.',
    rating: 4,
  },
  {
    id: '4',
    offerId: '4',
    date: '2019-06-18',
    user: {
      name: 'Lucas',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    comment:
      'Short walk to the old town. Quiet at night and well equipped.',
    rating: 4,
  },
  {
    id: '5',
    offerId: '5',
    date: '2019-02-10',
    user: {
      name: 'Emma',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: false,
    },
    comment:
      'Bright apartment near museums and cafes. Would happily return.',
    rating: 5,
  },
  {
    id: '6',
    offerId: '6',
    date: '2019-07-07',
    user: {
      name: 'Jonas',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: true,
    },
    comment:
      'Harbor view was lovely, and the host shared great local tips.',
    rating: 4,
  },
  {
    id: '7',
    offerId: '7',
    date: '2019-08-15',
    user: {
      name: 'Mia',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true,
    },
    comment:
      'Cozy room in a lively area, but still quiet at night.',
    rating: 4,
  },
  {
    id: '8',
    offerId: '8',
    date: '2019-09-03',
    user: {
      name: 'Leo',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false,
    },
    comment:
      'Compact studio with everything needed for a short stay.',
    rating: 4,
  },
];

export { reviews };
