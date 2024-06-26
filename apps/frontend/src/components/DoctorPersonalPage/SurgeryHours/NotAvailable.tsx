import React from "react";
import { PlusIcon, Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button.tsx";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import TodayUnavailabilityModal from "@/components/DoctorPersonalPage/SurgeryHours/TodayUnavailabilityModal.tsx";
import CardContainer from "@/components/CardContainer/CardContainer";
import { useToast } from "@/components/ui/use-toast";
import { exceptions } from "@/mockData/DoctorPersonalPage/exceptions.ts";
import { extractTime } from "@/lib/utils.ts";

const NotAvailable = () => {
  const { toast } = useToast();
  const [todayUnavailability, setTodayUnavailability] = React.useState(false);

  const handleOpenNewTodayUnavailabilityModal = () => {
    setTodayUnavailability(true);
  };

  const handleDeleteUnavailability = (id: number) => {
    // eslint-disable-next-line no-console
    console.log(`Was removed ${id}`);
    toast({
      description: "Neprítomnosť bola úspešne zrušená",
    });
  };

  return (
    <>
      <ExpandableSection
        className="mb-10 flex flex-col"
        type="single"
        triggerValue="Termíny neprítomnosti"
        value="terminy-nepritomnosti"
      >
        <div className="flex flex-col gap-5 items-center">
          <Button className="w-full" onClick={handleOpenNewTodayUnavailabilityModal}>
            <PlusIcon className="mr-2" />
            Zadať neprítomnosť pre dnešný deň
          </Button>
        </div>
        <section className="mt-5 flex flex-col gap-5">
          {exceptions.map((exception) => (
            <CardContainer key={exception.id} className="p-2 flex items-center gap-5">
              <h3>
                <span className="font-medium">Dátum:</span> {exception.date}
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
