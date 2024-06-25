import React, { memo, useState } from "react";
import { StarIcon, StarFilledIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";

interface RatingProps {
  rating: number;
  onChange: (rating: number) => void;
}

const Rating = memo(({ onChange, rating }: RatingProps) => {
  const [hoveredStar, setHoveredStar] = useState<number>(0);

  const handleRating = (newRating: number) => {
    onChange(newRating);
  };

  const handleMouseEnter = (star: number) => {
    setHoveredStar(star);
  };

  const handleMouseLeave = () => {
    setHoveredStar(0);
  };

  return (
    <div className="flex my-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Button
          type="button"
          key={star}
          onClick={() => handleRating(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          className="cursor-pointer bg-transparent border-none p-0 hover:bg-transparent hover:scale-110"
          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
        >
          {hoveredStar >= star || rating >= star ? (
            <StarFilledIcon className="text-orange-300 w-6 h-6 hover:scale-110" />
          ) : (
            <StarIcon className="text-orange-300 w-6 h-6 hover:scale-110" />
          )}
        </Button>
      ))}
    </div>
  );
});

export default Rating;
