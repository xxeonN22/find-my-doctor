import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Paging from "@/components/Paging/Paging";

interface TimeWindowsProps {
  selectedTime: string;
  setSelectedTime: Dispatch<SetStateAction<string>>;
}

const getItemsPerPage = () => {
  if (window.innerWidth >= 1280) {
    return 12;
  }
  if (window.innerWidth >= 640) {
    return 8;
  }
  return 6;
};

const TimeWindowSelect = ({ selectedTime, setSelectedTime }: TimeWindowsProps) => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const fakeData = [
    "7:00",
    "7:30",
    "8:00",
    "9:00",
    "10:00",
    "11:00",
    "11:30",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];
  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const paginatedRatings = fakeData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  return (
    <div className="grid grid-cols-4 gap-2 md:grid-cols-6">
      {paginatedRatings.map((data) => (
        <Button
          onClick={() => setSelectedTime(data)}
          type="button"
          variant="outline"
          key={data}
          className={`transition-all duration-300 ease-in  hover:bg-primary hover:text-white ${selectedTime === data ? "bg-primary text-white" : ""}`}
        >
          {data}
        </Button>
      ))}
      <Paging className="col-span-4 mt-5 md:col-span-6" totalPages={fakeData.length} onPageChange={setCurrentPage} />
    </div>
  );
};

export default TimeWindowSelect;
