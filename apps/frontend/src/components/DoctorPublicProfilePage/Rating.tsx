import React from "react";
import { StarFilledIcon } from "@radix-ui/react-icons";
import CardContainer from "@/components/CardContainer/CardContainer";

interface RatingInterface {
  name: string;
  rating: number;
  description: string;
}

const Rating = ({ name, rating, description }: RatingInterface) => (
  <CardContainer className="w-80 h-48 p-5">
    <div className="flex gap-2 items-center border-b-2">
      <h2 className="text-lg">{name}</h2>
      {[...Array(rating)].map((fakeRating) => (
        <StarFilledIcon key={fakeRating} className="text-orange-300 w-4 h-4 hover:scale-110" />
      ))}
    </div>
    <p>{description}</p>
  </CardContainer>
);

export default Rating;
