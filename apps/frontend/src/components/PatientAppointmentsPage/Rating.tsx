import React, { memo, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { StarIcon, StarFilledIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form.tsx";

const FormSchema = z.object({
  ratingText: z.string().optional(),
  rating: z.number().min(1, "Rating is required").max(5),
});

type RatingProps = {
  form: UseFormReturn<z.infer<typeof FormSchema>>;
};

const Rating = memo(({ form }: RatingProps) => {
  const [rating, setRating] = useState<number>(0);
  const [hoveredStar, setHoveredStar] = useState<number>(0);

  const handleRating = (newRating: number) => {
    setRating(newRating);
    form.setValue("rating", newRating);
  };

  const handleMouseEnter = (star: number) => {
    setHoveredStar(star);
  };

  const handleMouseLeave = () => {
    setHoveredStar(0);
  };

  return (
    <FormField
      control={form.control}
      name="rating"
      render={({ field }) => (
        <FormItem className="w-full flex flex-col items-center">
          <span className="text-sm">Počet hviezdičiek</span>
          <FormControl>
            <div {...field} className="flex my-2">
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
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
});

export default Rating;
