import React from "react";
import { PlusIcon, Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";
import TodayUnavailabilityModal from "@/components/DoctorProfilePage/SurgeryHoursTab/TodayUnavailabilityModal";
import CardContainer from "@/components/CardContainer/CardContainer";
import { extractTime, transformTimeStampToDate } from "@/lib/utils";
import useHoursExceptions from "@/hooks/DoctorProfilePage/useHoursExceptions";

const NotAvailable: React.FC = () => {
  const {
    isLoading,
    isError,
    handleDeleteUnavailability,
    handleOpenNewTodayUnavailabilityModal,
    data,
    setTodayUnavailability,
    todayUnavailability,
  } = useHoursExceptions();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading data</div>;
  }

  return (
    <>
      <ExpandableSection
        className="mb-5 flex flex-col"
        type="single"
        triggerValue="Termíny neprítomnosti"
        value="terminy-nepritomnosti"
      >
        <div className="flex flex-col gap-5 items-center">
          <Button className="w-full" onClick={handleOpenNewTodayUnavailabilityModal}>
            <PlusIcon className="mr-2" />
            Pridať neprítomnosť
          </Button>
        </div>
        <section className="mt-5 flex flex-col gap-5">
          {data?.exceptions.map((exception) => (
            <CardContainer key={exception.id} className="p-2 flex items-center gap-5">
              <h3>
                <span className="font-medium">Dátum:</span> {transformTimeStampToDate(exception.date, false)}
              </h3>
              {exception?.from && <p>od: {extractTime(exception.from)}</p>}
              {exception?.to && <p>do: {extractTime(exception.to)}</p>}
              <Button
                onClick={() => handleDeleteUnavailability(exception.id)}
                variant="ghost"
                className="h-fit p-2 ml-auto"
              >
                <Cross2Icon className="text-primary " />
              </Button>
            </CardContainer>
          ))}
        </section>
      </ExpandableSection>

      {todayUnavailability && <TodayUnavailabilityModal setTodayUnavailability={setTodayUnavailability} />}
    </>
  );
};

export default NotAvailable;
