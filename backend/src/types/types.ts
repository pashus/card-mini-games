import type { CARD_MODERATION_STATUSES, CARD_STATUSES } from "../constants";

export interface IUser {
  id: number;
  email: string;
}

export interface IYnCategory {
  id: number;
  name: string;
  color: string;
}

export type TYnCardStatus = keyof typeof CARD_STATUSES;
export type TYnCardModerationStatus = keyof typeof CARD_MODERATION_STATUSES;

export interface IYnCard {
  id: number;
  nextYnCardId: number | null;
  title: string;
  image: string;
  cardColor: string;
  question: string;
  answer: string;
  status: TYnCardStatus;
  categories: IYnCategory[] | [];
  liked: number;
  difficulty: number;
  duration: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IYnReview {
  id: number;
  cardId: number;
  liked: number;
  difficulty: number;
  duration: number;
  createdAt: Date;
}
