import { BaseModelId } from "./common";

export type Rating = {
  rating: number;
  text: string;
  createdAt: string;
  updatedAt: string;
};

export type RatingWithId = BaseModelId & Rating;
