import React from "react";
import { StarFilledIcon } from "@radix-ui/react-icons";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import Rating from "@/components/DoctorPublicProfilePage/Rating";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import Paging from "@/components/Paging/Paging.tsx";
import useReviews from "@/hooks/DoctorPublicProfilePage/useReviews";

const Reviews: React.FC = () => {
  const { isLoading, error, ratings, setCurrentPage, totalPages } = useReviews();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading doctor ratings.</p>;
  }

  return (
    <ExpandableSection type="single" value="ratings" triggerValue={<Rating />} className="w-full">
      <section>
        {ratings.map((rating) => (
          <CardContainer key={rating.id} className="flex flex-col gap-2 p-2">
            <p className="flex items-center gap-1">
              <StarFilledIcon className="text-yellow-400" /> {rating.rating}
            </p>
            <p className="mb-2 text-muted-foreground text-sm">
              {rating.patient.user.name} {rating.patient.user.surname}
            </p>
            <p>{rating.text}</p>
          </CardContainer>
        ))}
      </section>
      <Paging totalPages={totalPages} onPageChange={setCurrentPage} className="mt-5" />
    </ExpandableSection>
  );
};

export default Reviews;
