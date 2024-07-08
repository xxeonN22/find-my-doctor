import React from "react";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import { Separator } from "@/components/ui/separator";
import { extractTime } from "@/lib/utils";
import useSurgeryHours from "@/hooks/DoctorPublicProfilePage/useSurgeryHours";

const SurgeryHours: React.FC = () => {
  const { hours, isLoading, error } = useSurgeryHours();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading doctor hours.</p>;
  }

  return (
    <ExpandableSection type="single" value="surgeryHours" triggerValue="Ordinačné hodiny" className="w-full">
      <CardContainer className="grid grid-cols-2 place-items-center">
        <p className="font-medium mt-2">Deň v týždni</p>
        <p className="font-medium mt-2">Ordinačné hodiny</p>
        <Separator className="col-span-2 mt-3" />
        {hours.map((hour) => (
          <React.Fragment key={hour.id}>
            <p className="py-3">{hour.day}</p>
            <p>
              {extractTime(hour.from)} - {extractTime(hour.to)}
            </p>
            <Separator className="col-span-2" />
          </React.Fragment>
        ))}
      </CardContainer>
    </ExpandableSection>
  );
};

export default SurgeryHours;
