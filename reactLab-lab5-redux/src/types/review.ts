export type ReviewUser = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

export type Review = {
  id: string;
  offerId: string;
  date: string;
  user: ReviewUser;
  comment: string;
  rating: number;
};
